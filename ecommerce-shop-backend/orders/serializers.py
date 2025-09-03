from decimal import Decimal
from rest_framework import serializers
from .models import Order, OrderItem
from carts.models import CartItem

class OrderItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderItem
        fields = ['id', 'product', 'quantity', 'price', 'subtotal']
        read_only_fields = ['id', 'price', 'subtotal']

class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)

    class Meta:
        model = Order
        fields = [
            'id',
            'user',
            'total_amount',
            'status',
            'placed_at',
            'shipping_address',
            'payment_status',
            'items'
        ]
        read_only_fields = ['id', 'user', 'total_amount', 'status', 'placed_at', 'items']

    def create(self, validated_data):
        """
        Create an order for the authenticated user using their cart items.
        """
        request = self.context.get('request')
        user = request.user

        # Create the order shell with user + basic fields from payload
        shipping_address = validated_data.get('shipping_address', '')
        payment_status = validated_data.get('payment_status', 'Pending')

        order = Order.objects.create(
            user=user,
            shipping_address=shipping_address,
            payment_status=payment_status,
            status='pending',
            total_amount=Decimal('0.00'),
        )

        # Pull cart items for this user
        cart_items = CartItem.objects.filter(user=user).select_related('product')
        if not cart_items.exists():
            # If you prefer to reject empty-cart orders, uncomment next line:
            # raise serializers.ValidationError({"cart": "Your cart is empty."})
            pass

        total = Decimal('0.00')
        order_items = []
        for ci in cart_items:
            price = Decimal(str(ci.product.price))  # ensure Decimal
            subtotal = price * ci.quantity
            order_items.append(OrderItem(
                order=order,
                product=ci.product,
                quantity=ci.quantity,
                price=price,
                subtotal=subtotal
            ))
            total += subtotal

        if order_items:
            OrderItem.objects.bulk_create(order_items)

        # Update total_amount
        order.total_amount = total
        order.save(update_fields=['total_amount'])

        # OPTIONAL: clear cart after order is created
        cart_items.delete()

        return order

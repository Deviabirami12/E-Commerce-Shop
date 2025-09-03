from rest_framework import viewsets, permissions
from rest_framework.response import Response
from rest_framework.decorators import action
from .models import Order
from .serializers import OrderSerializer

class IsOwner(permissions.BasePermission):
    def has_object_permission(self, request, view, obj):
        return obj.user == request.user

class OrderViewSet(viewsets.ModelViewSet):
    """
    create: Create a new order from the authenticated user's cart.
    list: List the authenticated user's orders.
    retrieve: Get a single order owned by the user.
    """
    serializer_class = OrderSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        # Only show the logged-in user's orders
        return Order.objects.filter(user=self.request.user).order_by('-placed_at')

    def get_serializer_context(self):
        # Ensure serializer has access to request for request.user
        ctx = super().get_serializer_context()
        ctx.update({"request": self.request})
        return ctx

    def perform_create(self, serializer):
        # We set user inside serializer.create via request.user (using context).
        # If you prefer to set here, you can do: serializer.save(user=self.request.user)
        serializer.save()

    @action(detail=True, methods=['post'], permission_classes=[permissions.IsAuthenticated, IsOwner])
    def cancel(self, request, pk=None):
        order = self.get_object()
        if order.status in ['pending', 'processing']:
            order.status = 'cancelled'
            order.save(update_fields=['status'])
            return Response({"detail": "Order cancelled."})
        return Response({"detail": "Order cannot be cancelled in its current status."}, status=400)

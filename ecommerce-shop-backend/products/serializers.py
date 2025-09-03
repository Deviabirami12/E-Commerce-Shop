from rest_framework import serializers
from .models import Category, Product
from accounts.serializers import UserSerializer

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id','name','slug']

class ProductSerializer(serializers.ModelSerializer):
    owner = UserSerializer(read_only=True)
    category = CategorySerializer(read_only=True)
    category_id = serializers.PrimaryKeyRelatedField(
        queryset=Category.objects.all(), source='category', write_only=True, required=False
    )

    class Meta:
        model = Product
        fields = ['id','owner','title','description','price','stock','is_active','created_at','updated_at','category','category_id']

    def create(self, validated_data):
        # category is set by category_id -> source mapping
        return super().create(validated_data)

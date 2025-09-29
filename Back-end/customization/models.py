from django.db import models

# Create your models here.
from django.db import models
from products.models import Product, Inventory


class CustomizerImage(models.Model):
    product = models.OneToOneField(Product, on_delete=models.CASCADE, related_name="customizer_images")
    front_image = models.ImageField(upload_to="customizer_canvas/")
    back_image = models.ImageField(upload_to="customizer_canvas/")


class Customization(models.Model):
    order_item = models.OneToOneField("orders.OrderItem", on_delete=models.CASCADE, related_name="customization")
    uploaded_image = models.ImageField(upload_to="customer_prints/")
    placement_data = models.JSONField()

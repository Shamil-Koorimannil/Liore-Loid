from django.contrib import admin
from .models import Order, OrderItem  # whatever models exist in orders/models.py

admin.site.register(Order)
admin.site.register(OrderItem)

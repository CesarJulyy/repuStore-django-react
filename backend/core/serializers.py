from rest_framework import serializers
from .models import Repuesto

class RepuestoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Repuesto
        fields = ["id", "nombre", "codigo", "stock", "precio", "imagen", "creado_en"]

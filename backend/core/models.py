from django.db import models
from django.contrib.auth.models import User


class Repuesto(models.Model):
    owner = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="repuestos"
    )
    nombre = models.CharField(max_length=120)
    codigo = models.CharField(max_length=40)
    stock = models.PositiveIntegerField(default=0)
    precio = models.DecimalField(max_digits=10, decimal_places=2)

    # ✅ CAMPO DE IMAGEN (funcionalidad avanzada)
    imagen = models.ImageField(
        upload_to="repuestos/",
        null=True,
        blank=True
    )

    creado_en = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.codigo} - {self.nombre}"

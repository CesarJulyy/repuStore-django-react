from rest_framework import generics
from rest_framework.permissions import IsAuthenticated
from rest_framework.views import APIView
from rest_framework.response import Response

from .models import Repuesto
from .serializers import RepuestoSerializer


class MeView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user
        return Response({
            "id": user.id,
            "username": user.username,
            "email": user.email,
        })


class RepuestoListCreateView(generics.ListCreateAPIView):
    serializer_class = RepuestoSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Repuesto.objects.filter(owner=self.request.user).order_by("-creado_en")

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)


class RepuestoDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = RepuestoSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        # Solo permite ver/editar/eliminar repuestos del usuario logueado
        return Repuesto.objects.filter(owner=self.request.user)

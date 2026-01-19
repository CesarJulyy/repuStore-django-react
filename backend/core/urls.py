from django.urls import path
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from .views import MeView, RepuestoListCreateView, RepuestoDetailView

urlpatterns = [
    path("auth/login/", TokenObtainPairView.as_view(), name="jwt_login"),
    path("auth/refresh/", TokenRefreshView.as_view(), name="jwt_refresh"),

    path("me/", MeView.as_view(), name="me"),

    path("repuestos/", RepuestoListCreateView.as_view(), name="repuestos"),
    path("repuestos/<int:pk>/", RepuestoDetailView.as_view(), name="repuesto_detail"),
]

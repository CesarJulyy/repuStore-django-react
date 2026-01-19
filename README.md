# RepuStore

Sistema de gestión de repuestos mecánicos desarrollado como proyecto académico, utilizando **Django REST Framework** para el backend y **React + Vite** para el frontend.

El sistema permite a cada usuario gestionar sus propios repuestos de forma segura mediante autenticación **JWT (JSON Web Tokens)**.

---

## 🎯 Objetivo del proyecto

Digitalizar y simplificar la gestión de repuestos mecánicos para pequeños negocios o talleres, permitiendo:

- Control de stock
- Registro de precios
- Asociación de repuestos a un usuario
- Gestión segura mediante autenticación

---

## 🛠️ Tecnologías utilizadas

### Backend
- Python
- Django
- Django REST Framework
- Simple JWT
- SQLite
- Pillow (subida de imágenes)

### Frontend
- React
- Vite
- JavaScript
- CSS

---

## 🔐 Autenticación

El sistema utiliza autenticación **JWT**, donde:
- El usuario inicia sesión
- Se genera un token de acceso
- Los endpoints están protegidos y solo permiten acceso con token válido

---

## 📦 Funcionalidades principales

### Backend (API REST)
- Login con JWT
- Endpoint protegido `/api/me/`
- CRUD de repuestos:
  - Crear repuesto
  - Listar repuestos del usuario
  - Actualizar repuesto
  - Eliminar repuesto
- Subida de imagen por repuesto (funcionalidad avanzada)

### Frontend
- Login de usuario
- Visualización de datos del usuario autenticado
- Formulario para crear repuestos
- Lista de repuestos propios
- Subida y visualización de imágenes
- Cierre de sesión

---

## 🚀 Cómo ejecutar el proyecto en local

### Backend
```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
/>

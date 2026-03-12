# 🛒 ReactShop - Tienda Online

## 📌 Descripción

ReactShop es una aplicación web de comercio electrónico desarrollada con **React** y **Bootstrap**, que permite a los usuarios explorar productos tecnológicos, agregarlos a favoritos, añadirlos al carrito de compras y gestionar sus compras de manera sencilla.

La aplicación está diseñada para simular una tienda online moderna, con una interfaz clara, componentes reutilizables y gestión de estado mediante **Context API**.

---

## 🚀 Características principales

* 📦 Visualización de productos destacados
* ❤️ Sistema de **productos favoritos**
* 🛒 **Carrito de compras dinámico**
* 🔢 Contador automático de productos en carrito y favoritos
* 💰 Cálculo automático del **total del carrito**
* ⭐ Sistema de **valoraciones (rating)** de productos
* 🔖 Visualización de **descuentos en porcentaje**
* 📱 Diseño **responsive** adaptable a diferentes dispositivos
* ⚛️ Gestión global del estado mediante **Context API**

---

## 🖥️ Interfaz gráfica

La aplicación cuenta con varias secciones principales:

### Landing Page

Página principal que muestra:

* Hero de bienvenida
* Productos destacados
* Secciones informativas
* Llamado a la acción para explorar productos

### Productos

Listado de artículos donde el usuario puede:

* Ver información del producto
* Añadir productos al carrito
* Guardar productos en favoritos

### Favoritos

Sección donde el usuario puede visualizar los productos que ha marcado como favoritos.

### Carrito de Compras

Permite:

* Visualizar los productos agregados
* Eliminar productos
* Ver el total de la compra
* Gestionar los artículos seleccionados

### Mi Cuenta

Formulario para:

* Iniciar sesión
* Registrarse
* Validación de datos mediante un **custom hook**

---

## 🏗️ Arquitectura del Proyecto

El proyecto sigue una estructura modular basada en componentes reutilizables.

```plaintext
src
│
├── components
│   ├── layout
│   │   ├── Header.jsx
│   │   └── Footer.jsx
│   │
│   └── pages
│       ├── Content.jsx
│       ├── Favorites.jsx
│       ├── Mybuys.jsx
│       └── MyAccount.jsx
│
├── context
│   └── ShopContext.jsx
│
├── hooks
│   └── useFormValidation.js
│
├── assets
│   └── products
│
└── App.jsx
```

### Tecnologías utilizadas

* React
* Bootstrap
* Material UI Icons
* Context API
* JavaScript (ES6)

---

## 👨‍💻 Datos importantes del Autor

**Nombre:** Yonier Viveros
**Proyecto:** ReactShop - Tienda Online
**Tecnologías:** React, Bootstrap, JavaScript
**Año:** 2026

Este proyecto fue desarrollado como práctica para el aprendizaje de desarrollo frontend con React, enfocándose en la creación de interfaces dinámicas y manejo de estado global.

---

## 📄 Licencia

Proyecto desarrollado con fines educativos.

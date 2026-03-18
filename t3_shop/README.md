# 💄 BeautyStore - Tienda Online de Maquillaje

## 📌 Descripción

**BeautyStore** es una aplicación web de comercio electrónico desarrollada con **React** y **Bootstrap**, que permite a los usuarios explorar productos de maquillaje, guardarlos en favoritos, agregarlos al carrito de compras y gestionar sus compras de manera sencilla.

La aplicación simula el funcionamiento de una **tienda online de cosméticos**, utilizando **componentes reutilizables**, **Context API para el manejo de estado global** y una interfaz **responsive** adaptable a diferentes dispositivos.

El sistema permite gestionar dinámicamente la **cantidad de productos en el carrito**, actualizando automáticamente el **subtotal de cada producto y el total de la compra**.

---

# 🚀 Características principales

* 💄 Visualización de productos de maquillaje
* ❤️ Sistema de **productos favoritos**
* 🛒 **Carrito de compras dinámico**
* ➕➖ Control para **aumentar o disminuir la cantidad de productos**
* 💰 **Cálculo automático del subtotal por producto**
* 💵 **Actualización automática del total del carrito**
* 🔢 Contador de productos en carrito y favoritos
* ⭐ Sistema de **valoración (rating)** de productos
* 🔖 Visualización de **descuentos en productos**
* 📱 Diseño **responsive**
* ⚛️ Manejo de estado global mediante **Context API**

---

# 🖥️ Interfaz gráfica

La aplicación cuenta con diferentes secciones que permiten simular el funcionamiento de una tienda online de maquillaje.

## 🏠 Landing Page

Página principal donde se presentan:

* Hero de bienvenida
* Productos destacados
* Información sobre la tienda
* Acceso rápido al catálogo de maquillaje

---

## 💄 Productos

En esta sección el usuario puede:

* Visualizar productos de maquillaje
* Ver precios y descuentos
* Añadir productos al carrito
* Guardar productos en favoritos

---

## ❤️ Favoritos

Sección donde el usuario puede visualizar los productos de maquillaje que ha marcado como favoritos.

También permite **eliminar productos de la lista de favoritos**.

---

## 🛒 Carrito de Compras

El carrito permite:

* Visualizar los productos agregados
* Aumentar o disminuir la cantidad de productos
* Eliminar productos del carrito
* Ver el **precio unitario de cada producto**
* Ver el **subtotal por producto**
* Visualizar el **total de la compra actualizado automáticamente**

---

## 👤 Mi Cuenta

Sección que incluye:

* Formulario de **inicio de sesión**
* Registro de usuario
* Validación de datos utilizando un **custom hook**

---

# 🏗️ Arquitectura del Proyecto

El proyecto utiliza una estructura modular basada en **componentes reutilizables**, facilitando el mantenimiento y la escalabilidad.

```plaintext
src
│
├── components
│   ├── layout
        ├── Content.jsx
│   │   ├── Header.jsx
│   │   └── Footer.jsx
│   │
│   └── pages
│      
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

---

# 🧰 Tecnologías utilizadas

* ⚛️ React
* 🎨 Bootstrap
* 🧩 Material UI Icons
* 🌐 Context API
* 📜 JavaScript (ES6)

---

# 👨‍💻 Datos importantes del autor

**Nombre:** Estefanía Echeverry
**Proyecto:** BeautyStore - Tienda Online de Maquillaje
**Tecnologías:** React, Bootstrap, JavaScript
**Año:** 2026

Este proyecto fue desarrollado como práctica para el aprendizaje de **desarrollo frontend con React**, enfocándose en la creación de interfaces dinámicas, manejo de estado global y organización modular del código.

---

# 📄 Licencia

Proyecto desarrollado con fines educativos.

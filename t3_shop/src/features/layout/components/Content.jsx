import React, { useContext } from "react";
import { ShopContext } from "../../context/ShopContext";


import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";

export const Content = () => {

  const { agregarFavorito, quitarFavorito, favoritos, agregarCarrito } = useContext(ShopContext);

  const productos = [
    {
      id: 1,
      nombre: "Audífonos Bluetooth Sony",
      precio: 160000,
      descuento: 120000,
      imagen: "/products/audifonosSony.jpg",
      rating: 4
    },
    {
      id: 2, 
      nombre: "Mouse Gamer RGB",
      precio: 85000,
      descuento: 69000,
      imagen: "products/Mouse Gamer RGB.jpg",
      rating: 5
    },
    {
      id: 3,
      nombre: "Teclado Mecánico",
      precio: 210000,
      descuento: 179000,
      imagen: "/products/Teclado Mecánico.jpg",
      rating: 4
    },
    {
      id: 4,
      nombre: "Smartwatch Deportivo",
      precio: 280000,
      descuento: 240000,
      imagen: "/products/Smartwatch Deportivo.jpg",
      rating: 3
    }
  ];

  return (
    <>

      {/* HERO */}
      <section className="bg-light py-5">
        <div className="container text-center">

          <h1 className="display-4 fw-bold mb-3">
            Descubre los mejores productos
          </h1>

          <p className="lead text-muted mb-4">
            Tecnología, calidad y los mejores precios.
          </p>

          <a href="#articulos" className="btn btn-primary btn-lg">
            Explorar ahora
          </a>

        </div>
      </section>


      {/* PRODUCTOS */}
      <section id="articulos" className="py-5">

        <div className="container">

          <h2 className="text-center mb-5">
            Artículos destacados
          </h2>

          <div className="row g-4">

            {productos.map((producto) => {

              const esFavorito = favoritos.some(f => f.id === producto.id);

              const descuentoPorcentaje =
                Math.round(((producto.precio - producto.descuento) / producto.precio) * 100);

              return (

                <div key={producto.id} className="col-md-6 col-lg-3">

                  <div className="card h-100 shadow-sm border-0">

                    <div className="position-relative">

                      {/* etiqueta descuento */}
                      <span className="badge bg-danger position-absolute m-2">
                        -{descuentoPorcentaje}%
                      </span>

                      {/* BOTÓN FAVORITOS */}
                      <button
                        onClick={() =>
                          esFavorito
                            ? quitarFavorito(producto.id)
                            : agregarFavorito(producto)
                        }
                        className="btn btn-light position-absolute"
                        style={{
                          top: "10px",
                          right: "10px",
                          borderRadius: "50%"
                        }}
                      >
                        {esFavorito
                          ? <FavoriteIcon color="error" />
                          : <FavoriteBorderIcon />}
                      </button>

                      <img
                        src={producto.imagen}
                        className="card-img-top"
                        style={{ height: "220px", objectFit: "cover" }}
                        alt={producto.nombre}
                      />

                    </div>

                    <div className="card-body d-flex flex-column">

                      <h5 className="card-title">
                        {producto.nombre}
                      </h5>

                      {/* Rating dinámico */}
                      <div className="text-warning mb-2">
                        {"⭐".repeat(producto.rating)}
                        {"☆".repeat(5 - producto.rating)}
                      </div>

                      {/* precios */}
                      <div className="mt-auto">

                        <p className="text-muted mb-1">
                          <del>${producto.precio.toLocaleString()}</del>
                        </p>

                        <h5 className="text-primary">
                          ${producto.descuento.toLocaleString()}
                        </h5>

                        <button
                          className="btn btn-primary w-100 mt-2"
                          onClick={() => agregarCarrito(producto)}
                        >
                          🛒 Añadir al carrito
                        </button>

                      </div>

                    </div>

                  </div>

                </div>

              )

            })}

          </div>

        </div>

      </section>

      {/* BENEFICIOS */}
<section className="bg-light py-5">

  <div className="container">

    <div className="row text-center">

      <div className="col-md-4 mb-4">
        <h4>🚚 Envíos rápidos</h4>
        <p className="text-muted">
          Entregamos tus productos de forma rápida y segura en todo el país.
        </p>
      </div>

      <div className="col-md-4 mb-4">
        <h4>🔒 Compra segura</h4>
        <p className="text-muted">
          Todos los pagos están protegidos con sistemas de seguridad.
        </p>
      </div>

      <div className="col-md-4 mb-4">
        <h4>⭐ Calidad garantizada</h4>
        <p className="text-muted">
          Productos seleccionados con las mejores valoraciones.
        </p>
      </div>

    </div>

  </div>

</section>




{/* TESTIMONIOS */}
<section className="bg-light py-5">

  <div className="container">

    <h2 className="text-center mb-5">
      💬 Opiniones de clientes
    </h2>

    <div className="row">

      <div className="col-md-4 mb-4">

        <div className="card shadow-sm h-100">

          <div className="card-body">

            <p className="text-muted">
              "Excelente calidad en los productos y envío muy rápido."
            </p>

            <h6 className="mt-3">
              ⭐⭐⭐⭐⭐ Juan Pérez
            </h6>

          </div>

        </div>

      </div>

      <div className="col-md-4 mb-4">

        <div className="card shadow-sm h-100">

          <div className="card-body">

            <p className="text-muted">
              "Compré un teclado gamer y funciona perfecto."
            </p>

            <h6 className="mt-3">
              ⭐⭐⭐⭐⭐ María Gómez
            </h6>

          </div>

        </div>

      </div>

      <div className="col-md-4 mb-4">

        <div className="card shadow-sm h-100">

          <div className="card-body">

            <p className="text-muted">
              "Muy buenos precios comparado con otras tiendas."
            </p>

            <h6 className="mt-3">
              ⭐⭐⭐⭐ Carlos Ruiz
            </h6>

          </div>

        </div>

      </div>

    </div>

  </div>

</section>


{/* CALL TO ACTION */}
<section className="py-5">

  <div className="container text-center">

    <h2 className="mb-3">
      ¿Listo para mejorar tu setup?
    </h2>

    <p className="text-muted mb-4">
      Explora nuestra colección completa de productos tecnológicos.
    </p>

    <a href="#articulos" className="btn btn-dark btn-lg">
      Ver todos los productos
    </a>

  </div>

</section>

    </>
  );
};
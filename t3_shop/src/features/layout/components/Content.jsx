import React, { useContext } from "react";
import { ShopContext } from "../../context/ShopContext";

import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";

export const Content = () => {

  const { agregarFavorito, quitarFavorito, favoritos, agregarCarrito } = useContext(ShopContext);

  const productos = [
    {
      id: 1,
      nombre: "Labial Matte Profesional",
      precio: 60000,
      descuento: 45000,
      imagen: "/products/labial.png",
      rating: 5
    },
    {
      id: 2,
      nombre: "Base Líquida HD",
      precio: 95000,
      descuento: 75000,
      imagen: "/products/base.jpg",
      rating: 4
    },
    {
      id: 3,
      nombre: "Paleta de Sombras Glam",
      precio: 120000,
      descuento: 99000,
      imagen: "/products/sombras.jpg",
      rating: 5
    },
    {
      id: 4,
      nombre: "Set de Brochas Profesional",
      precio: 140000,
      descuento: 110000,
      imagen: "/products/brochas.jpg",
      rating: 4
    }
  ];

  return (
    <>

      {/* HERO */}
      <section className="bg-light py-5">
        <div className="container text-center">

          <h1 className="display-4 fw-bold mb-3">
            Descubre tu belleza
          </h1>

          <p className="lead text-muted mb-4">
            Maquillaje profesional con la mejor calidad y estilo.
          </p>

          <a href="#articulos" className="btn btn-danger btn-lg">
            Explorar productos
          </a>

        </div>
      </section>


      {/* PRODUCTOS */}
      <section id="articulos" className="py-5">

        <div className="container">

          <h2 className="text-center mb-5 text-white">
            Productos destacados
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

                      {/* descuento */}
                      <span className="badge bg-danger position-absolute m-2">
                        -{descuentoPorcentaje}%
                      </span>

                      {/* favoritos */}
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

                      {/* rating */}
                      <div className="text-warning mb-2">
                        {"⭐".repeat(producto.rating)}
                        {"☆".repeat(5 - producto.rating)}
                      </div>

                      <div className="mt-auto">

                        <p className="text-muted mb-1">
                          <del>${producto.precio.toLocaleString()}</del>
                        </p>

                        <h5 className="text-danger">
                          ${producto.descuento.toLocaleString()}
                        </h5>

                        <button
                          className="btn btn-danger w-100 mt-2"
                          onClick={() => agregarCarrito(producto)}
                        >
                          🛍️ Añadir al carrito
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
          Entregamos tus productos de belleza de forma rápida y segura.
        </p>
      </div>

      <div className="col-md-4 mb-4">
        <h4>💳 Compra segura</h4>
        <p className="text-muted">
          Pagos protegidos para que compres con total tranquilidad.
        </p>
      </div>

      <div className="col-md-4 mb-4">
        <h4>💄 Calidad profesional</h4>
        <p className="text-muted">
          Maquillaje seleccionado con las mejores valoraciones.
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
              "Los labiales tienen una calidad increíble y duran todo el día."
            </p>

            <h6 className="mt-3">
              ⭐⭐⭐⭐⭐ Laura Martínez
            </h6>

          </div>

        </div>

      </div>

      <div className="col-md-4 mb-4">

        <div className="card shadow-sm h-100">

          <div className="card-body">

            <p className="text-muted">
              "La base líquida es perfecta para mi tipo de piel."
            </p>

            <h6 className="mt-3">
              ⭐⭐⭐⭐⭐ Camila Torres
            </h6>

          </div>

        </div>

      </div>

      <div className="col-md-4 mb-4">

        <div className="card shadow-sm h-100">

          <div className="card-body">

            <p className="text-muted">
              "Las brochas son suaves y de calidad profesional."
            </p>

            <h6 className="mt-3">
              ⭐⭐⭐⭐ Daniela Ruiz
            </h6>

          </div>

        </div>

      </div>

    </div>

  </div>

</section>


{/* CTA */}
<section className="py-5">

  <div className="container text-center">

    <h2 className="mb-3 text-white" >
      Resalta tu belleza natural
    </h2>

    <p className=" mb-4 text-white">
      Descubre nuestra colección completa de maquillaje profesional.
    </p>

    <a href="#Articles" className="btn btn-dark btn-lg">
      Ver todos los productos
    </a>

  </div>

</section>

    </>
  );
};
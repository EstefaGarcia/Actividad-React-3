import React, { useContext } from "react";
import { ShopContext } from "../context/ShopContext";

import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";

export const Offers = () => {

  const {
    agregarCarrito,
    agregarFavorito,
    quitarFavorito,
    favoritos
  } = useContext(ShopContext);

  const ofertas = [
    {
      id: 101,
      nombre: "Labial Matte Deluxe",
      precio: 70000,
      descuento: 49000,
      imagen: "/products/labial.png",
      descripcion: "Color intenso y larga duración.",
      rating: 5
    },
    {
      id: 102,
      nombre: "Base Líquida HD",
      precio: 98000,
      descuento: 69000,
      imagen: "/products/base.jpg",
      descripcion: "Cobertura perfecta con acabado natural.",
      rating: 4
    },
    {
      id: 103,
      nombre: "Paleta de Sombras Glam",
      precio: 140000,
      descuento: 99000,
      imagen: "/products/sombras.jpg",
      descripcion: "Colores vibrantes para looks profesionales.",
      rating: 5
    },
    {
      id: 104,
      nombre: "Kit de Brochas Profesional",
      precio: 160000,
      descuento: 120000,
      imagen: "/products/brochas.jpg",
      descripcion: "Brochas suaves ideales para maquillaje completo.",
      rating: 4
    }
  ];

  return (

    <section className="py-5" style={{background:"#fff5f7"}}>

      <div className="container">

        <h2 className="text-center mb-5">
          💄 Ofertas de belleza
        </h2>

        <div className="row g-4">

          {ofertas.map((producto) => {

            const esFavorito = favoritos.some(f => f.id === producto.id);

            const porcentaje = Math.round(
              ((producto.precio - producto.descuento) / producto.precio) * 100
            );

            return (

              <div key={producto.id} className="col-md-6 col-lg-3">

                <div className="card h-100 shadow-sm border-0">

                  <div className="position-relative">

                    {/* descuento */}
                    <span className="badge bg-danger position-absolute m-2">
                      -{porcentaje}%
                    </span>

                    {/* favorito */}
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
                        ? <FavoriteIcon color="error"/>
                        : <FavoriteBorderIcon/>
                      }
                    </button>

                    <img
                      src={producto.imagen}
                      loading="lazy"
                      className="card-img-top"
                      style={{height:"220px", objectFit:"cover"}}
                      alt={producto.nombre}
                    />

                  </div>

                  <div className="card-body d-flex flex-column">

                    <h5>{producto.nombre}</h5>

                    <p className="text-muted">
                      {producto.descripcion}
                    </p>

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
                        🛍️ Comprar oferta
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

  );
};
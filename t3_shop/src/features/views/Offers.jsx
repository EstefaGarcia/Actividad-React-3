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
      nombre: "Audífonos Sony WH",
      precio: 220000,
      descuento: 160000,
      imagen: "/products/audifonosSony.jpg",
      descripcion: "Sonido premium con cancelación de ruido.",
      rating: 5
    },
    {
      id: 102,
      nombre: "Mouse Gamer RGB",
      precio: 85000,
      descuento: 59000,
      imagen: "products/Mouse Gamer RGB.jpg",
      descripcion: "Alta precisión para gaming.",
      rating: 4
    },
    {
      id: 103,
      nombre: "Teclado Mecánico Pro",
      precio: 240000,
      descuento: 179000,
      imagen: "/products/Teclado Mecánico.jpg",
      descripcion: "Switches mecánicos ultra rápidos.",
      rating: 4
    },
    {
      id: 104,
      nombre: "Smartwatch Deportivo",
      precio: 320000,
      descuento: 240000,
      imagen: "/products/Monitor 24'' Full HD.jpg",
      descripcion: "Controla tu salud y actividad.",
      rating: 4
    }
  ];

  return (

    <section className="py-5 bg-light">

      <div className="container">

        <h2 className="text-center mb-5">
          🔥 Ofertas especiales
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

                      <h5 className="text-primary">
                        ${producto.descuento.toLocaleString()}
                      </h5>

                      <button
                        className="btn btn-danger w-100 mt-2"
                        onClick={() => agregarCarrito(producto)}
                      >
                        🛒 Comprar oferta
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
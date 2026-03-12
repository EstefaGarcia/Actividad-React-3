import React, { useContext } from "react";
import { ShopContext } from "../context/ShopContext";

import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";

export const Articles = () => {

  const { agregarFavorito, quitarFavorito, favoritos, agregarCarrito } = useContext(ShopContext);

  const articulos = [
    {
      id: 1,
      nombre: "Audífonos Bluetooth Sony",
      precio: 160000,
      descuento: 130000,
      imagen: "/products/audifonosSony.jpg",
      descripcion: "Sonido de alta calidad y batería de larga duración.",
      rating: 4
    },
    {
      id: 2,
      nombre: "Mouse Gamer RGB",
      precio: 85000,
      descuento: 69000,
      imagen: "products/Mouse Gamer RGB.jpg",
      descripcion: "Alta precisión y luces RGB personalizables.",
      rating: 5
    },
    {
      id: 3,
      nombre: "Teclado Mecánico Gamer",
      precio: 210000,
      descuento: 179000,
      imagen: "/products/Teclado Mecánico.jpg",
      descripcion: "Switches mecánicos para mayor velocidad.",
      rating: 4
    },
    {
      id: 4,
      nombre: "Monitor 24'' Full HD",
      precio: 720000,
      descuento: 650000,
      imagen: "/products/Monitor 24'' Full HD.jpg",
      descripcion: "Pantalla ideal para gaming y trabajo.",
      rating: 4
    },
    {
      id: 5,
      nombre: "Silla Gamer Ergonómica",
      precio: 950000,
      descuento: 820000,
      imagen: "/products/Silla Gamer Ergonómica.jpg",
      descripcion: "Comodidad y soporte para largas sesiones.",
      rating: 5
    },
    {
      id: 6,
      nombre: "Webcam HD 1080p",
      precio: 120000,
      descuento: 98000,
      imagen: "/products/Webcam HD 1080p.jpg",
      descripcion: "Perfecta para videollamadas y streaming.",
      rating: 4
    },
    {
      id: 7,
      nombre: "Parlante Bluetooth JBL",
      precio: 180000,
      descuento: 150000,
      imagen: "/products/Parlante Bluetooth JBL.jpg",
      descripcion: "Sonido potente y portátil.",
      rating: 4
    },
    {
      id: 8,
      nombre: "Disco SSD 1TB",
      precio: 350000,
      descuento: 299000,
      imagen: "/products/Disco SSD 1TB.jpg",
      descripcion: "Mayor velocidad para tu computador.",
      rating: 5
    },
    {
      id: 9,
      nombre: "Laptop Gamer RTX",
      precio: 5200000,
      descuento: 4700000,
      imagen: "/products/Laptop Gamer RTX.jpg",
      descripcion: "Potencia extrema para juegos y trabajo.",
      rating: 5
    },
    {
      id: 10,
      nombre: "Smartwatch Deportivo",
      precio: 280000,
      descuento: 240000,
      imagen: "/products/Smartwatch Deportivo.jpg",
      descripcion: "Controla tu salud y actividad diaria.",
      rating: 4
    }
  ];

  return (
    <section className="py-5">

      <div className="container">

        <h2 className="text-center mb-5">
          Todos nuestros artículos
        </h2>

        <div className="row g-4">

          {articulos.map((articulo) => {

            const esFavorito = favoritos.some(f => f.id === articulo.id);

            const descuentoPorcentaje =
              Math.round(((articulo.precio - articulo.descuento) / articulo.precio) * 100);

            return (

              <div className="col-md-6 col-lg-3" key={articulo.id}>

                <div className="card h-100 shadow-sm border-0">

                  <div className="position-relative">

                    {/* etiqueta descuento */}
                    <span className="badge bg-danger position-absolute m-2">
                      -{descuentoPorcentaje}%
                    </span>

                    {/* BOTÓN FAVORITO */}
                    <button
                      onClick={() =>
                        esFavorito
                          ? quitarFavorito(articulo.id)
                          : agregarFavorito(articulo)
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
                      src={articulo.imagen}
                      className="card-img-top"
                      style={{ height: "220px", objectFit: "cover" }}
                      alt={articulo.nombre}
                    />

                  </div>

                  <div className="card-body d-flex flex-column">

                    <h5 className="card-title">
                      {articulo.nombre}
                    </h5>

                    <p className="card-text text-muted">
                      {articulo.descripcion}
                    </p>

                    {/* rating dinámico */}
                    <div className="text-warning mb-2">
                      {"⭐".repeat(articulo.rating)}
                      {"☆".repeat(5 - articulo.rating)}
                    </div>

                    <div className="mt-auto">

                      <p className="text-muted mb-1">
                        <del>${articulo.precio.toLocaleString()}</del>
                      </p>

                      <h5 className="text-primary">
                        ${articulo.descuento.toLocaleString()}
                      </h5>

                      <button
                        className="btn btn-primary w-100 mt-2"
                        onClick={() => agregarCarrito(articulo)}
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
  );
};
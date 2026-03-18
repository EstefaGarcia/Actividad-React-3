import React, { useContext } from "react";
import { ShopContext } from "../context/ShopContext";

import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";

export const Articles = () => {

  const { agregarFavorito, quitarFavorito, favoritos, agregarCarrito } = useContext(ShopContext);

  const articulos = [
    {
      id: 1,
      nombre: "Labial Matte Profesional",
      precio: 65000,
      descuento: 49000,
      imagen: "/products/labial.png",
      descripcion: "Color intenso y acabado mate de larga duración.",
      rating: 5
    },
    {
      id: 2,
      nombre: "Base Líquida HD",
      precio: 95000,
      descuento: 78000,
      imagen: "/products/base.jpg",
      descripcion: "Cobertura uniforme con efecto natural.",
      rating: 4
    },
    {
      id: 3,
      nombre: "Paleta de Sombras Glam",
      precio: 120000,
      descuento: 98000,
      imagen: "/products/sombras.jpg",
      descripcion: "Colores vibrantes para looks profesionales.",
      rating: 5
    },
    {
      id: 4,
      nombre: "Máscara de Pestañas Volumen",
      precio: 70000,
      descuento: 55000,
      imagen: "/products/mascara-pestanas.jpg",
      descripcion: "Volumen y definición desde la primera aplicación.",
      rating: 4
    },
    {
      id: 5,
      nombre: "Set de Brochas Profesional",
      precio: 150000,
      descuento: 120000,
      imagen: "/products/brochas.jpg",
      descripcion: "Brochas suaves ideales para maquillaje completo.",
      rating: 5
    },
    {
      id: 6,
      nombre: "Iluminador Glow",
      precio: 80000,
      descuento: 65000,
      imagen: "/products/Iluminador.jpg",
      descripcion: "Resalta tu rostro con brillo natural.",
      rating: 4
    },
    {
      id: 7,
      nombre: "Delineador Líquido Waterproof",
      precio: 60000,
      descuento: 47000,
      imagen: "/products/delineador.jpg",
      descripcion: "Trazos precisos y resistentes al agua.",
      rating: 4
    },
    {
      id: 8,
      nombre: "Polvo Compacto Matte",
      precio: 85000,
      descuento: 69000,
      imagen: "/products/polvo-compacto.jpg",
      descripcion: "Controla el brillo y fija el maquillaje.",
      rating: 5
    },
    {
      id: 9,
      nombre: "Kit Skincare Facial",
      precio: 210000,
      descuento: 179000,
      imagen: "/products/skincare-kit.jpg",
      descripcion: "Rutina completa para una piel radiante.",
      rating: 5
    },
    {
      id: 10,
      nombre: "Rubor Profesional",
      precio: 75000,
      descuento: 62000,
      imagen: "/products/rubor.jpg",
      descripcion: "Color natural que resalta tus mejillas.",
      rating: 4
    },
    {
  id: 11,
  nombre: "Rubor Compacto Natural",
  precio: 75000,
  descuento: 59000,
  imagen: "/products/rubor-compacto.jpg",
  descripcion: "Aporta color natural a tus mejillas con acabado suave y luminoso.",
  rating: 4
},
{
  id: 12,
  nombre: "Spray Fijador de Maquillaje",
  precio: 72000,
  descuento: 58000,
  imagen: "/products/fijador-maquillaje.jpg",
  descripcion: "Mantiene tu maquillaje intacto durante todo el día.",
  rating: 5
}
  ];

  return (
    <section className="py-5">

      <div className="container">

        <h2 className="text-center mb-5 text-white">
          💄 Todos nuestros productos de belleza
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

                    {/* rating */}
                    <div className="text-warning mb-2">
                      {"⭐".repeat(articulo.rating)}
                      {"☆".repeat(5 - articulo.rating)}
                    </div>

                    <div className="mt-auto">

                      <p className="text-muted mb-1">
                        <del>${articulo.precio.toLocaleString()}</del>
                      </p>

                      <h5 className="text-danger">
                        ${articulo.descuento.toLocaleString()}
                      </h5>

                      <button
                        className="btn btn-danger w-100 mt-2"
                        onClick={() => agregarCarrito(articulo)}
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
  );
};
import React, { useContext } from "react";
import { ShopContext } from "../../context/ShopContext";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

export const Favorites = () => {

  const { favoritos, quitarFavorito, agregarCarrito } = useContext(ShopContext);

  return (
    <section className="py-5">

      <div className="container">

        <h2 className="text-center mb-5 text-white" >
          💄 Tus productos favoritos
        </h2>

        {favoritos.length === 0 ? (

          <div className="text-center  text-white">
            <h5>No tienes productos guardados</h5>
            <p className="  text-white">
              Explora nuestro catálogo de maquillaje y guarda los que más te gusten.
            </p>
          </div>

        ) : (

          <div className="row g-4">

            {favoritos.map((producto) => (

              <div key={producto.id} className="col-md-6 col-lg-3">

                <div className="card h-100 shadow-sm border-0">

                  <img
                    src={producto.imagen}
                    className="card-img-top"
                    style={{ height: "220px", objectFit: "cover" }}
                    alt={producto.nombre}
                  />

                  <div className="card-body d-flex flex-column">

                    <h5>{producto.nombre}</h5>

                    <p className="text-muted">
                      {producto.descripcion}
                    </p>

                    <h5 className="text-danger mb-3">
                      ${producto.precio.toLocaleString()}
                    </h5>

                    <div className="mt-auto d-flex gap-2">

                      {/* agregar carrito */}
                      <button
                        className="btn btn-danger w-100"
                        onClick={() => agregarCarrito(producto)}
                      >
                        <ShoppingCartIcon fontSize="small" /> Comprar
                      </button>

                      {/* quitar favorito */}
                      <button
                        className="btn btn-outline-danger"
                        onClick={() => quitarFavorito(producto.id)}
                      >
                        <FavoriteIcon />
                      </button>

                    </div>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </section>
  );
};
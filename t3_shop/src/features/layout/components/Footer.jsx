import React from "react";

export const Footer = () => {

  const year = new Date().getFullYear();

  return (

    <footer className="bg-dark text-white mt-5 pt-5 pb-3">

      <div className="container">

        <div className="row">

          {/* Marca */}
          <div className="col-md-4 mb-4">

            <h5 className="fw-bold">
              ReactShop
            </h5>

            <p className="text-muted">
              Encuentra los mejores productos de tecnología con los mejores precios.
            </p>

          </div>

          {/* Navegación */}
          <div className="col-md-4 mb-4">

            <h6 className="fw-bold">
              Navegación
            </h6>

            <ul className="list-unstyled">

              <li>
                <a href="/" className="text-decoration-none text-light">
                  Inicio
                </a>
              </li>

              <li>
                <a href="/articles" className="text-decoration-none text-light">
                  Productos
                </a>
              </li>

              <li>
                <a href="/offers" className="text-decoration-none text-light">
                  Ofertas
                </a>
              </li>

              <li>
                <a href="/myaccount" className="text-decoration-none text-light">
                  Mi cuenta
                </a>
              </li>

            </ul>

          </div>

          {/* Contacto */}
          <div className="col-md-4 mb-4">

            <h6 className="fw-bold">
              Contacto
            </h6>

            <p className="text-muted mb-1">
              Medellín, Colombia
            </p>

            <p className="text-muted mb-1">
              soporte@reactshop.com
            </p>

            <p className="text-muted">
              +57 300 000 0000
            </p>

          </div>

        </div>

        <hr className="border-secondary" />

        {/* Copyright */}
        <div className="text-center">

          <small className="text-muted">
            © {year} ReactShop | Desarrollado por Yonier Viveros
          </small>

        </div>

      </div>

    </footer>

  );

};
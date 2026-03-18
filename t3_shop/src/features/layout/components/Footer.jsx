import React from "react";

export const Footer = () => {

  const year = new Date().getFullYear();

  return (

    <footer className="bg-dark text-white mt-5 pt-5 pb-3">

      <div className="container-fluid px-5">

        <div className="row">

          {/* Marca */}
          <div className="col-md-3 mb-4">

            <h5 className="fw-bold">
              💄 BeautyStore
            </h5>

            <p className="text-muted">
              Descubre productos de maquillaje de alta calidad para resaltar tu belleza.
              Ofrecemos cosméticos profesionales, skincare y accesorios de maquillaje.
            </p>

          </div>


          {/* Categorías */}
          <div className="col-md-3 mb-4">

            <h6 className="fw-bold">Categorías</h6>

            <ul className="list-unstyled">

              <li><a href="/articles" className="text-decoration-none text-light">Labiales</a></li>

              <li><a href="/articles" className="text-decoration-none text-light">Bases de maquillaje</a></li>

              <li><a href="/articles" className="text-decoration-none text-light">Sombras</a></li>

              <li><a href="/articles" className="text-decoration-none text-light">Brochas</a></li>

              <li><a href="/articles" className="text-decoration-none text-light">Skincare</a></li>

            </ul>

          </div>


          {/* Ayuda */}
          <div className="col-md-3 mb-4">

            <h6 className="fw-bold">Ayuda</h6>

            <ul className="list-unstyled">

              <li><a href="/" className="text-decoration-none text-light">Preguntas frecuentes</a></li>

              <li><a href="/" className="text-decoration-none text-light">Envíos y entregas</a></li>

              <li><a href="/" className="text-decoration-none text-light">Cambios y devoluciones</a></li>

              <li><a href="/" className="text-decoration-none text-light">Términos y condiciones</a></li>

              <li><a href="/" className="text-decoration-none text-light">Política de privacidad</a></li>

            </ul>

          </div>


          {/* Contacto */}
          <div className="col-md-3 mb-4">

            <h6 className="fw-bold">Contacto</h6>

            <p className="text-muted mb-1">📍 Medellín, Colombia</p>

            <p className="text-muted mb-1">📧 contacto@beautystore.com</p>

            <p className="text-muted mb-3">📞 +57 300 000 0000</p>

            <h6 className="fw-bold">Síguenos</h6>

            <div className="d-flex gap-3">

              <a href="/" className="text-light text-decoration-none">Instagram</a>

              <a href="/" className="text-light text-decoration-none">Facebook</a>

              <a href="/" className="text-light text-decoration-none">TikTok</a>

            </div>

          </div>

        </div>

        <hr className="border-secondary" />

        <div className="text-center">

          <small className="text-muted">
            © {year} BeautyStore | Desarrollado por Yonier Viveros
          </small>

        </div>

      </div>

    </footer>

  );

};
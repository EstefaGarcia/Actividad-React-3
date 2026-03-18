import { createContext, useState } from "react";

export const ShopContext = createContext();

export const ShopProvider = ({ children }) => {

  const [favoritos, setFavoritos] = useState([]);
  const [carrito, setCarrito] = useState([]);

  // agregar favorito
  const agregarFavorito = (producto) => {
    setFavoritos((prev) => [...prev, producto]);
  };

  // agregar carrito
  const agregarCarrito = (producto) => {

    setCarrito((prev) => {

      const existe = prev.find(p => p.id === producto.id);

      if (existe) {
        return prev.map(p =>
          p.id === producto.id
            ? { ...p, cantidad: p.cantidad + 1 }
            : p
        );
      }

      return [...prev, { ...producto, cantidad: 1 }];

    });

  };

  // eliminar favorito
  const quitarFavorito = (id) => {
    setFavoritos((prev) => prev.filter(p => p.id !== id));
  };

  // quitar del carrito
  const quitarCarrito = (id) => {

    setCarrito((prev) => {

      const producto = prev.find(p => p.id === id);

      if (producto.cantidad > 1) {

        return prev.map(p =>
          p.id === id
            ? { ...p, cantidad: p.cantidad - 1 }
            : p
        );

      }

      return prev.filter(p => p.id !== id);

    });

  };

  // total carrito
  const totalCarrito = carrito.reduce(
    (total, producto) => total + producto.precio * producto.cantidad,
    0
  );

  return (
    <ShopContext.Provider
      value={{
        favoritos,
        carrito,
        agregarFavorito,
        agregarCarrito,
        quitarFavorito,
        quitarCarrito,
        totalCarrito
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};
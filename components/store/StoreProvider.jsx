"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import ProductView from "./ProductView";
import Cursor from "./Cursor";
import Loader from "./Loader";

const StoreContext = createContext(null);
export const useStore = () => useContext(StoreContext);

/*
 * Estado de la tienda de una página: qué recurso está abierto en la vista de producto.
 * Fuerza el tema claro mientras está montada (y marca <html data-store> para los estilos
 * que solo aplican aquí), y monta el cursor, el loader y la vista de producto.
 */
export default function StoreProvider({ products, children }) {
  const [current, setCurrent] = useState(null);
  useEffect(() => {
    const root = document.documentElement;
    const previous = root.dataset.theme;
    root.dataset.theme = "light";
    root.dataset.store = "drop";
    return () => { root.dataset.theme = previous; delete root.dataset.store; };
  }, []);
  const openProduct = useCallback(id => setCurrent(id), []);
  const closeProduct = useCallback(() => setCurrent(null), []);
  return <StoreContext.Provider value={{ products, current, openProduct, closeProduct }}>
    <Loader/>
    {children}
    <Cursor/>
    {current && <ProductView products={products} id={current} onClose={closeProduct}/>}
  </StoreContext.Provider>;
}

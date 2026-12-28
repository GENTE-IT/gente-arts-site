"use client";

import { createContext, useCallback, useContext, useState } from "react";
import ProductView from "./ProductView";
import Cursor from "./Cursor";
import Loader from "./Loader";

const StoreContext = createContext(null);
export const useStore = () => useContext(StoreContext);

export default function StoreProvider({ products, children }) {
  const [current, setCurrent] = useState(null);
  const openProduct = useCallback(id => setCurrent(id), []);
  const closeProduct = useCallback(() => setCurrent(null), []);
  return <StoreContext.Provider value={{ products, current, openProduct, closeProduct }}>
    <Loader/>
    {children}
    <Cursor/>
    {current && <ProductView products={products} id={current} onClose={closeProduct}/>}
  </StoreContext.Provider>;
}

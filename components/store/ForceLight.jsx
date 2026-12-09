"use client";

import { useEffect } from "react";

// La tienda de una página está pensada en claro: fuerza el tema mientras está montada y lo devuelve al salir.
export default function ForceLight() {
  useEffect(() => {
    const root = document.documentElement;
    const previous = root.dataset.theme;
    root.dataset.theme = "light";
    return () => { root.dataset.theme = previous; };
  }, []);
  return null;
}

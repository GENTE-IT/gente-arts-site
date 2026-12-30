"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "./motion/gsap";

// Elementos sobre los que el punto se abre en un aro, para que se note que se pueden pulsar.
const PRESSABLE = "a, button, summary, label, select, [role='button'], [role='tab'], [data-cursor]";
// Campos de texto: el punto se esconde y se ve el cursor de escritura del sistema.
const TYPING = "input:not([type='range']):not([type='checkbox']):not([type='radio']), textarea, [contenteditable='true']";

/*
 * Cursor de la web, en todas las páginas: sustituye al puntero del sistema por un punto que sigue al ratón.
 * Sobre enlaces y botones se abre en un aro; sobre los productos, en un círculo con «Ver».
 * Solo con ratón y sin «reducir movimiento»; en el resto de casos se queda el puntero normal.
 * Con un diálogo abierto (la ficha de producto) vuelve el puntero normal, porque el diálogo se pinta por encima de todo.
 */
export default function Cursor() {
  const root = useRef(null);
  const [label, setLabel] = useState("");
  const [mode, setMode] = useState("");
  useGSAP(() => {
    gsap.matchMedia().add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const dot = root.current;
      const html = document.documentElement;
      html.classList.add("hasCursor");
      const x = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power3.out" });
      const y = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power3.out" });
      const move = event => { x(event.clientX); y(event.clientY); dot.dataset.on = ""; };
      const over = event => {
        const el = event.target;
        if (!el.closest) return;
        const tagged = el.closest("[data-cursor]");
        setLabel(tagged ? tagged.dataset.cursor : "");
        setMode(el.closest(TYPING) ? "isHidden" : el.closest(PRESSABLE) ? "isRing" : "");
      };
      const leave = () => { delete dot.dataset.on; };
      window.addEventListener("pointermove", move, { passive: true });
      document.addEventListener("pointerover", over);
      html.addEventListener("pointerleave", leave);
      return () => { html.classList.remove("hasCursor"); window.removeEventListener("pointermove", move); document.removeEventListener("pointerover", over); html.removeEventListener("pointerleave", leave); };
    });
  }, { scope: root });
  return <div className={`siteCursor ${label ? "isBig" : mode}`} ref={root} aria-hidden="true"><span>{label}</span></div>;
}

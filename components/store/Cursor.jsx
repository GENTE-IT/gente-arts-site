"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "../motion/gsap";

// Cursor de la tienda: un punto que sigue al ratón y se convierte en un círculo con «Ver» sobre los productos. Solo con puntero fino.
export default function Cursor() {
  const root = useRef(null);
  const [label, setLabel] = useState("");
  useGSAP(() => {
    gsap.matchMedia().add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const dot = root.current;
      const x = gsap.quickTo(dot, "x", { duration: 0.35, ease: "power3.out" });
      const y = gsap.quickTo(dot, "y", { duration: 0.35, ease: "power3.out" });
      const move = event => { x(event.clientX); y(event.clientY); dot.classList.add("isOn"); };
      const over = event => { const target = event.target.closest?.("[data-cursor]"); setLabel(target ? target.dataset.cursor : ""); };
      const leave = () => dot.classList.remove("isOn");
      window.addEventListener("pointermove", move, { passive: true });
      document.addEventListener("pointerover", over);
      document.documentElement.addEventListener("pointerleave", leave);
      return () => { window.removeEventListener("pointermove", move); document.removeEventListener("pointerover", over); document.documentElement.removeEventListener("pointerleave", leave); };
    });
  }, { scope: root });
  return <div className={`storeCursor ${label ? "isBig" : ""}`} ref={root} aria-hidden="true"><span>{label}</span></div>;
}

"use client";

import { useEffect, useId, useRef, useState } from "react";

/*
 * Botón de icono de la cabecera que abre un panel pequeño (idioma, perfil).
 * Se cierra con Esc, con un clic fuera o al elegir algo (close() se pasa al contenido).
 */
export default function HeaderMenu({ icon, label, className = "", children }) {
  const id = useId();
  const root = useRef(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const outside = event => { if (!root.current?.contains(event.target)) setOpen(false); };
    const key = event => { if (event.key === "Escape") { setOpen(false); root.current?.querySelector("button")?.focus(); } };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", key);
    root.current?.querySelector(".headerPanel button, .headerPanel a")?.focus();
    return () => { document.removeEventListener("pointerdown", outside); document.removeEventListener("keydown", key); };
  }, [open]);
  return <div className={`headerMenu ${open ? "isOpen" : ""} ${className}`} ref={root}>
    <button type="button" className="headerIcon" aria-label={label} title={label} aria-expanded={open} aria-controls={`${id}-panel`} onClick={() => setOpen(value => !value)}>{icon}</button>
    {open && <div className="headerPanel" id={`${id}-panel`}>{children(() => setOpen(false))}</div>}
  </div>;
}

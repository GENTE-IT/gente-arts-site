"use client";

import { useEffect, useId, useRef, useState } from "react";
import Icon from "./Icon";
import Rayas from "./brand/Rayas";

/*
 * Desplegable del sistema de diseño (sustituye al <select> del navegador).
 * Patrón listbox de WAI-ARIA: se abre con clic, Enter, Espacio o flechas; las flechas,
 * Inicio y Fin recorren las opciones; Enter elige; Esc o un clic fuera lo cierran.
 * La opción elegida lleva las tres rayas de la marca.
 */
export default function Select({ label, value, options, onChange, className = "", renderValue }) {
  const id = useId();
  const root = useRef(null);
  const list = useRef(null);
  const [open, setOpen] = useState(false);
  const selectedIndex = Math.max(0, options.findIndex(option => option.value === value));
  const [active, setActive] = useState(selectedIndex);
  const current = options[selectedIndex];

  useEffect(() => {
    if (!open) return;
    const close = event => { if (!root.current?.contains(event.target)) setOpen(false); };
    document.addEventListener("pointerdown", close);
    list.current?.focus();
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);

  const show = () => { setActive(selectedIndex); setOpen(true); };
  const choose = index => { onChange(options[index].value); setOpen(false); root.current?.querySelector("button")?.focus(); };

  const onButtonKey = event => {
    if (["ArrowDown", "ArrowUp", "Enter", " "].includes(event.key)) { event.preventDefault(); show(); }
  };
  const onListKey = event => {
    const last = options.length - 1;
    const moves = { ArrowDown: Math.min(last, active + 1), ArrowUp: Math.max(0, active - 1), Home: 0, End: last };
    if (event.key in moves) { event.preventDefault(); setActive(moves[event.key]); }
    else if (event.key === "Enter" || event.key === " ") { event.preventDefault(); choose(active); }
    else if (event.key === "Escape" || event.key === "Tab") { if (event.key === "Escape") event.preventDefault(); setOpen(false); root.current?.querySelector("button")?.focus(); }
  };

  return <div className={`select ${open ? "isOpen" : ""} ${className}`} ref={root}>
    {label && <span className="selectLabel" id={`${id}-label`}>{label}</span>}
    <button type="button" className="selectButton" aria-haspopup="listbox" aria-expanded={open} aria-labelledby={`${id}-label ${id}-value`} onClick={() => (open ? setOpen(false) : show())} onKeyDown={onButtonKey}>
      <span id={`${id}-value`}>{renderValue ? renderValue(current) : current?.label}</span><Icon name="chevron" size={16}/>
    </button>
    {open && <ul className="selectList" role="listbox" ref={list} tabIndex={-1} aria-labelledby={`${id}-label`} aria-activedescendant={`${id}-${active}`} onKeyDown={onListKey}>
      {options.map((option, index) => <li key={option.value} id={`${id}-${index}`} role="option" aria-selected={index === selectedIndex} className={index === active ? "isActive" : ""} onPointerEnter={() => setActive(index)} onClick={() => choose(index)}>
        {option.label}{index === selectedIndex && <Rayas size={14}/>}
      </li>)}
    </ul>}
  </div>;
}

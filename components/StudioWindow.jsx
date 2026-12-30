"use client";

import { useState } from "react";
import { useI18n } from "./I18nProvider";

// Colores de acento de la guía de marca; «on» es el color del texto encima, con contraste suficiente.
const ACCENTS = [
  { id: "mint", value: "#93D2BC" },
  { id: "glitch", value: "#0C9397" },
  { id: "sunset", value: "#FA7959" },
  { id: "street", value: "#E94E5E" },
];
const SIDES = ["left", "center", "right"];
const CORNERS = [4, 12, 20];

/*
 * Ventana de GENTE Studio en la página de Studio: barra lateral, vista previa con dos avisos y panel de ajustes.
 * Los ajustes funcionan de verdad sobre la vista previa (color, posición y esquinas); no se publica nada.
 */
export default function StudioWindow() {
  const { t } = useI18n();
  const w = t.studio.window;
  const [accent, setAccent] = useState(ACCENTS[0].value);
  const [side, setSide] = useState("right");
  const [corner, setCorner] = useState(12);
  return <div className="sw" role="img" aria-label={w.label} style={{ "--accent": accent, "--corner": `${corner}px` }}>
    <div className="swBar" aria-hidden="true"><i/><i/><i/><span>GENTE Studio</span></div>
    <div className="swBody">
      <nav className="swSide" aria-hidden="true">{w.nav.map((item, i) => <span key={item} className={i === 1 ? "isOn" : ""}>{item}</span>)}</nav>
      <div className={`swPreview is-${side}`}>
        <div className="swToasts">{w.toasts.map(([title, text]) => <div key={title} className="swToast"><b>{title}</b><span>{text}</span></div>)}</div>
      </div>
      <div className="swPanel">
        <b className="swPanelTitle">{w.title}</b>
        <fieldset><legend>{w.accent}</legend><div className="swSwatches">{ACCENTS.map(item => <button key={item.id} type="button" aria-label={item.id} aria-pressed={accent === item.value} style={{ background: item.value }} onClick={() => setAccent(item.value)}/>)}</div></fieldset>
        <fieldset><legend>{w.position}</legend><div className="swSeg">{SIDES.map(item => <button key={item} type="button" aria-label={w.sides[item]} aria-pressed={side === item} onClick={() => setSide(item)}><i className={`is-${item}`}/></button>)}</div></fieldset>
        <fieldset><legend>{w.corners}</legend><div className="swSeg">{CORNERS.map(item => <button key={item} type="button" aria-label={`${item} px`} aria-pressed={corner === item} onClick={() => setCorner(item)}><i style={{ borderTopLeftRadius: item / 2 }}/></button>)}</div></fieldset>
        <span className="swPublish" aria-hidden="true">{w.publish}</span>
      </div>
    </div>
  </div>;
}

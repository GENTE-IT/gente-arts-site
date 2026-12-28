"use client";

import { useId, useState } from "react";
import Media from "../Media";
import Icon from "../Icon";
import { VI } from "../../data/drop";

/*
 * Configurador en vivo (demostración de GENTE Studio en la portada).
 * Se toca una notificación de GENTE Notifications sobre una escena del juego: nombre del servidor,
 * color de la paleta, estado, estilo y posición. Cada cambio vuelve a lanzar la notificación.
 * «Publicar» solo simula el último paso: no hay Studio ni conector todavía, y el bloque lo dice.
 */
const COLORS = [
  { id: "mint", label: "Mint Pixel", value: "var(--mint-pixel)", on: "#08121A" },
  { id: "glitch", label: "Glitch", value: "var(--glitch)", on: "#fff" },
  { id: "sunset", label: "Sunset Drive", value: "var(--sunset-drive)", on: "#08121A" },
  { id: "vice", label: "Vice Pink", value: "var(--vice-pink)", on: "#08121A" },
  { id: "street", label: "Street Pop", value: "var(--street-pop)", on: "#fff" },
  { id: "deep", label: "Deep Code", value: "var(--deep-code)", on: "#fff" },
];
const KINDS = [
  { id: "success", label: "Éxito", glyph: "✓", title: "Pago recibido", text: "+2.500 $ en tu cuenta" },
  { id: "warning", label: "Aviso", glyph: "!", title: "Depósito en reserva", text: "Busca una gasolinera" },
  { id: "error", label: "Error", glyph: "×", title: "Vehículo bloqueado", text: "Necesitas la llave" },
  { id: "info", label: "Info", glyph: "i", title: "Nuevo mensaje", text: "Lucía: ¿dónde estás?" },
];
const STYLES = [{ id: "panel", label: "Panel" }, { id: "compact", label: "Compacta" }, { id: "ribbon", label: "Cinta" }];
const CORNERS = [
  { id: "top-left", label: "Arriba a la izquierda" }, { id: "top-right", label: "Arriba a la derecha" },
  { id: "bottom-left", label: "Abajo a la izquierda" }, { id: "bottom-right", label: "Abajo a la derecha" },
];
const STEPS = ["Compra", "Personaliza", "Publica en tu servidor"];

function Choice({ name, legend, options, value, onChange, className = "", render }) {
  return <fieldset className={`liveField ${className}`}>
    <legend>{legend}</legend>
    <div className="liveOptions">{options.map(option => <label key={option.id} className={`liveOption ${value === option.id ? "isOn" : ""}`} title={option.label}>
      <input type="radio" name={name} value={option.id} checked={value === option.id} onChange={() => onChange(option.id)}/>
      {render ? render(option) : option.label}
    </label>)}</div>
  </fieldset>;
}

export default function LiveConfigurator() {
  const id = useId();
  const [server, setServer] = useState("Vice RP");
  const [color, setColor] = useState("mint");
  const [kind, setKind] = useState("success");
  const [style, setStyle] = useState("panel");
  const [corner, setCorner] = useState("top-right");
  const [touched, setTouched] = useState(false);
  const [published, setPublished] = useState(false);
  const [version, setVersion] = useState(0);
  const [replay, setReplay] = useState(0);

  const change = setter => value => { setter(value); setTouched(true); setPublished(false); setReplay(n => n + 1); };
  const tone = COLORS.find(item => item.id === color);
  const notice = KINDS.find(item => item.id === kind);
  const name = server.trim() || "Tu servidor";
  // La compra se da por hecha: el bloque empieza en «Personaliza» y termina al publicar.
  const step = published ? 4 : touched ? 3 : 2;

  return <section className="live" id="studio" aria-labelledby={`${id}-title`}>
    <header className="liveHead">
      <h2 id={`${id}-title`} className="liveTitle"><span>Compra una vez.</span> <span>Hazlo tuyo.</span></h2>
      <p className="liveLead">Cada producto se personaliza desde GENTE Studio y se actualiza en tu servidor sin tocar código. Pruébalo con esta notificación.</p>
    </header>

    <ol className="liveSteps" aria-label="Cómo funciona">{STEPS.map((label, i) => <li key={label} className={i + 1 < step ? "isDone" : i + 1 === step ? "isOn" : ""}>
      <span className="liveStepMark" aria-hidden="true">{i + 1 < step ? "✓" : i + 1}</span>{label}
      {i + 1 < step && <span className="srOnly"> (hecho)</span>}
    </li>)}</ol>

    <div className="liveBody">
      <div className="liveStage" data-corner={corner}>
        <Media src={VI.hero} alt="" sizes="(max-width: 900px) 100vw, 60vw"/>
        <span className="liveShade" aria-hidden="true"/>
        <div key={replay} className={`liveNote liveNote-${style}`} data-corner={corner} style={{ "--note": tone.value, "--note-on": tone.on }} role="status" aria-live="polite">
          <span className="liveGlyph" aria-hidden="true">{published ? "✓" : notice.glyph}</span>
          <span className="liveText">
            {style !== "compact" && <span className="liveServer">{name}</span>}
            <strong>{published ? "Configuración publicada" : notice.title}</strong>
            {style !== "compact" && <span className="liveMsg">{published ? `${name} · versión ${version}` : notice.text}</span>}
          </span>
          {style === "panel" && <span className="liveTimer" aria-hidden="true"/>}
        </div>
      </div>

      <form className="liveControls" onSubmit={event => { event.preventDefault(); setVersion(v => v + 1); setPublished(true); setTouched(true); setReplay(n => n + 1); }}>
        <label className="liveField liveName"><span className="liveLabel">Nombre del servidor</span>
          <input value={server} maxLength={18} onChange={event => change(setServer)(event.target.value)} autoComplete="off" spellCheck="false"/>
        </label>
        <Choice name={`${id}-color`} legend="Color" options={COLORS} value={color} onChange={change(setColor)} className="liveColors"
          render={option => <><span className="liveSwatch" style={{ background: option.value }}/><span className="srOnly">{option.label}</span></>}/>
        <Choice name={`${id}-kind`} legend="Estado" options={KINDS} value={kind} onChange={change(setKind)}/>
        <Choice name={`${id}-style`} legend="Estilo" options={STYLES} value={style} onChange={change(setStyle)}/>
        <Choice name={`${id}-corner`} legend="Posición" options={CORNERS} value={corner} onChange={change(setCorner)} className="liveCorners"
          render={option => <><span className="liveCorner" data-corner={option.id}/><span className="srOnly">{option.label}</span></>}/>
        <div className="liveActions">
          <button type="submit" className="button primaryButton">Publicar en mi servidor <Icon name="arrow" size={18}/></button>
          <p className="liveNoteText">Demostración. GENTE Studio llegará pronto.</p>
        </div>
      </form>
    </div>
  </section>;
}

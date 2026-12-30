"use client";

import { useId, useState } from "react";
import GraffitiWall from "./GraffitiWall";
import { useI18n } from "../I18nProvider";

/*
 * Configurador en vivo (demostración de GENTE Studio en la portada).
 * Una pared de grafiti (GraffitiWall) con la dupla de la marca pintada a spray: los botes eligen el color
 * y la pieza se vuelve a pintar; la notificación de GENTE Notifications va pegada como un cartel. No se publica nada: no hay Studio ni conector todavía.
 */
const COLORS = [
  { id: "mint", label: "Mint Pixel", value: "#93D2BC", on: "#08121A" },
  { id: "glitch", label: "Glitch", value: "#0C9397", on: "#fff" },
  { id: "sunset", label: "Sunset Drive", value: "#FA7959", on: "#08121A" },
  { id: "vice", label: "Vice Pink", value: "#FDA8A1", on: "#08121A" },
  { id: "street", label: "Street Pop", value: "#E94E5E", on: "#fff" },
  { id: "west", label: "West Coast", value: "#FFCCA7", on: "#08121A" },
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
const SERVER = "Vice RP";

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
  const { t } = useI18n();
  const L = t.live;
  const kinds = KINDS.map(kind => ({ ...kind, ...L.kinds[kind.id] }));
  const styles = STYLES.map(style => ({ ...style, label: L.styles[style.id] }));
  const corners = CORNERS.map(corner => ({ ...corner, label: L.corners[corner.id] }));
  const [color, setColor] = useState("mint");
  const [kind, setKind] = useState("success");
  const [style, setStyle] = useState("panel");
  const [corner, setCorner] = useState("top-right");
  const [touched, setTouched] = useState(false);
  const [replay, setReplay] = useState(0);
  const [piece, setPiece] = useState(0);

  const change = (setter, repaint) => value => { setter(value); setTouched(true); setReplay(n => n + 1); if (repaint) setPiece(n => n + 1); };
  const tone = COLORS.find(item => item.id === color);
  const notice = kinds.find(item => item.id === kind);
  const name = SERVER;
  // La compra se da por hecha: el bloque empieza en «Personaliza». Publicar no se simula: solo se nombra el paso.
  const step = touched ? 3 : 2;

  return <section className="live" id="studio" aria-labelledby={`${id}-title`}>
    <header className="liveHead">
      <h2 id={`${id}-title`} className="liveTitle"><span>{L.title}</span></h2>
      <p className="liveLead">{L.lead}</p>
    </header>

    <ol className="liveSteps" aria-label={L.stepsLabel}>{L.steps.map((label, i) => <li key={label} className={i + 1 < step ? "isDone" : i + 1 === step ? "isOn" : ""}>
      <span className="liveStepMark" aria-hidden="true">{i + 1 < step ? "✓" : i + 1}</span>{label}
      {i + 1 < step && <span className="srOnly"> {L.done}</span>}
    </li>)}</ol>

    <div className="liveBody">
      <GraffitiWall color={tone.value} piece={piece}>
        <div key={replay} className={`liveNote wallSticker liveNote-${style}`} data-corner={corner} style={{ "--note": tone.value, "--note-on": tone.on }} role="status" aria-live="polite">
          <span className="liveGlyph" aria-hidden="true">{notice.glyph}</span>
          <span className="liveText">
            {style !== "compact" && <span className="liveServer">{name}</span>}
            <strong>{notice.title}</strong>
            {style !== "compact" && <span className="liveMsg">{notice.text}</span>}
          </span>
          {style === "panel" && <span className="liveTimer" aria-hidden="true"/>}
        </div>
      </GraffitiWall>

      <div className="liveControls">
        <Choice name={`${id}-color`} legend={L.spray} options={COLORS} value={color} onChange={change(setColor, true)} className="liveColors"
          render={option => <><span className="liveCan" style={{ "--can": option.value }} aria-hidden="true"><i className="liveCanCap"/><i className="liveCanLabel"/></span><span className="srOnly">{option.label}</span></>}/>
        <Choice name={`${id}-kind`} legend={L.state} options={kinds} value={kind} onChange={change(setKind)}/>
        <Choice name={`${id}-style`} legend={L.style} options={styles} value={style} onChange={change(setStyle)}/>
        <Choice name={`${id}-corner`} legend={L.position} options={corners} value={corner} onChange={change(setCorner)} className="liveCorners"
          render={option => <><span className="liveCorner" data-corner={option.id}/><span className="srOnly">{option.label}</span></>}/>
        <p className="liveActions liveNoteText">{L.note}</p>
      </div>
    </div>
  </section>;
}

"use client";

import { useEffect, useState } from "react";
import Title from "./Title";
import Icon from "../Icon";
import { nextDrop, GAME } from "../../data/drop";

const pad = value => String(value).padStart(2, "0");
const LABELS = ["días", "horas", "min", "seg"];

// Cuenta atrás hasta la siguiente tanda (viernes, 18:00) y aviso por email. Cada cifra salta al cambiar.
export default function Countdown({ email }) {
  const [target, setTarget] = useState(null);
  const [left, setLeft] = useState(null);
  useEffect(() => {
    const date = nextDrop();
    setTarget(date);
    const tick = () => setLeft(Math.max(0, date - Date.now()));
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);
  const parts = left === null ? ["--", "--", "--", "--"] : [Math.floor(left / 86400000), Math.floor(left % 86400000 / 3600000), Math.floor(left % 3600000 / 60000), Math.floor(left % 60000 / 1000)].map(pad);
  const when = target ? target.toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" }) : "viernes";
  const remind = event => {
    event.preventDefault();
    const address = new FormData(event.currentTarget).get("email");
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(`Avísame del siguiente drop de ${GAME.label}`)}&body=${encodeURIComponent(`Avisadme cuando salga la siguiente tanda en: ${address}`)}`;
  };
  return <section className="dropNext" id="proximo">
    <p className="dropKicker" data-reveal="fade">La siguiente tanda · {GAME.label}</p>
    <Title small={`Sale el ${when}`} data-reveal>Viernes, 18:00</Title>
    <div className="countdown" role="timer" aria-live="off" data-reveal-group>{parts.map((value, index) => <span key={LABELS[index]} className="countTile"><strong key={value} className="countValue">{value}</strong><small>{LABELS[index]}</small></span>)}</div>
    <p className="dropNextCopy" data-reveal>Nuevos recursos para {GAME.place}, probados y documentados. Te escribimos en el minuto en que estén disponibles.</p>
    <form className="remind" onSubmit={remind} data-reveal><label className="srOnly" htmlFor="remind-email">Tu email</label><input id="remind-email" name="email" type="email" placeholder="Tu email" required/><button className="button darkButton" type="submit">Avísame <Icon name="arrow" size={16}/></button></form>
  </section>;
}

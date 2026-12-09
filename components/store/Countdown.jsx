"use client";

import { useEffect, useState } from "react";
import Title from "./Title";
import Icon from "../Icon";
import { nextDrop } from "../../data/drop";

const pad = value => String(value).padStart(2, "0");

// Cuenta atrás hasta el próximo drop (el viernes a las 18:00) y aviso por email.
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
  const labels = ["días", "horas", "min", "seg"];
  const when = target ? target.toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" }) : "viernes";
  const remind = event => {
    event.preventDefault();
    const address = new FormData(event.currentTarget).get("email");
    window.location.href = `mailto:${email}?subject=${encodeURIComponent("Avísame del próximo drop")}&body=${encodeURIComponent(`Avisadme cuando salga el próximo drop en: ${address}`)}`;
  };
  return <section className="dropNext" id="proximo">
    <p className="dropKicker">El próximo drop</p>
    <Title small={`Sale el ${when}`}>Viernes, 18:00</Title>
    <div className="countdown" role="timer" aria-live="off">{parts.map((value, index) => <span key={labels[index]} className="countTile"><strong>{value}</strong><small>{labels[index]}</small></span>)}</div>
    <p className="dropNextCopy">Nuevos recursos, probados y documentados. Te escribimos en el minuto en que estén disponibles.</p>
    <form className="remind" onSubmit={remind}><label className="srOnly" htmlFor="remind-email">Tu email</label><input id="remind-email" name="email" type="email" placeholder="Tu email" required/><button className="button darkButton" type="submit">Avísame <Icon name="arrow" size={16}/></button></form>
  </section>;
}

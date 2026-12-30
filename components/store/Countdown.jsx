"use client";

import { useEffect, useState } from "react";
import Icon from "../Icon";
import { nextDrop, GAME } from "../../data/drop";
import { useI18n } from "../I18nProvider";
import { INTL } from "../../lib/i18n";

const pad = value => String(value).padStart(2, "0");
const UNITS = 4;

function timeParts(ms) {
  const seconds = Math.floor(ms / 1000);
  return [Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60].map(pad);
}

export default function Countdown({ email }) {
  const { lang, t } = useI18n();
  const c = t.countdown;
  const [target, setTarget] = useState(null);
  const [{ parts, previous }, setClock] = useState({ parts: Array.from({ length: UNITS }, () => "--"), previous: [] });
  useEffect(() => {
    const date = nextDrop();
    setTarget(date);
    const tick = () => {
      const current = timeParts(Math.max(0, date - Date.now()));
      setClock(clock => ({ parts: current, previous: clock.parts }));
    };
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);
  const when = target ? target.toLocaleDateString(INTL[lang], { weekday: "long", day: "numeric", month: "long" }) : c.fallbackDay;
  const remind = event => {
    event.preventDefault();
    const address = new FormData(event.currentTarget).get("email");
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(c.subject(GAME.label))}&body=${encodeURIComponent(c.body(address))}`;
  };
  return <section className="dropNext" id="proximo">
    <h2 data-reveal="fade">{c.title}</h2>
    <time dateTime={target?.toISOString()} data-reveal>{when} · 18:00</time>
    <div className="countdown" role="timer" aria-live="off" data-reveal-group>
      {parts.map((value, index) => (
        <span key={index} className="countUnit">
          <strong aria-hidden="true">
            {value.split("").map((digit, position) => {
              const old = previous[index]?.[position];
              return <span className="countDigit" key={position}>
                <span key={digit} className="countWheel">
                  {old && old !== "-" && old !== digit && <span className="countOld">{old}</span>}
                  {digit}
                </span>
              </span>;
            })}
          </strong>
          <span className="srOnly">{value} </span>
          <small>{c.units[index]}</small>
        </span>
      ))}
    </div>
    <form className="remind" onSubmit={remind} data-reveal><label className="srOnly" htmlFor="remind-email">{c.email}</label><input id="remind-email" name="email" type="email" placeholder={c.email} required/><button className="button darkButton" type="submit">{c.remind} <Icon name="arrow" size={16}/></button></form>
  </section>;
}

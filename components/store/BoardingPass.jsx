"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "../Icon";
import { useI18n } from "../I18nProvider";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "../motion/gsap";

// Iniciales a partir del email: «lucia.martinez@…» → «LM».
const initials = address => {
  const name = address.split("@")[0].split(/[._\-+\d]+/).filter(Boolean);
  return ((name[0]?.[0] || "") + (name[1]?.[0] || name[0]?.[1] || "")).toUpperCase() || "GA";
};

/*
 * Billete a Leonida (sustituye al contador). Tarjeta de embarque Los Santos → Vice City con la silueta de la marca
 * en lámina metálica: cruza el perforado, así que al arrancarse la matriz un trozo de la pareja se va con ella.
 * Se inclina con el puntero (y se balancea solo) para que el reflejo recorra la lámina. Cuando está a la vista,
 * la matriz amaga con despegarse cada pocos segundos. Debajo, el aviso por correo (mailto: todavía no hay
 * lista de espera con servidor); al apuntarse, la matriz se arranca del todo y las iniciales pasan a «Pasajero».
 */
export default function BoardingPass({ email, id = "billete" }) {
  const { t } = useI18n();
  const b = t.pass;
  const root = useRef(null);
  const [passenger, setPassenger] = useState(null);
  const tear = useRef(null);

  // La silueta se coloca respecto al billete entero (--sx) y cada parte la desplaza lo que mide su propio
  // origen (--ox), para que el trozo de la matriz encaje con el resto.
  useEffect(() => {
    const pass = root.current.querySelector(".pass");
    const place = () => {
      pass.style.setProperty("--sx", `${pass.offsetWidth * 0.5}px`);
      pass.querySelectorAll(".passMain, .passStub").forEach(part => part.style.setProperty("--ox", `${part.offsetLeft}px`));
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(pass);
    return () => observer.disconnect();
  }, []);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    // Inclinación con el puntero; sin puntero, balanceo lento para que el reflejo se mueva solo.
    mm.add(MOTION_OK, () => {
      const pass = root.current.querySelector(".pass");
      const state = { x: .5, y: .5 };
      const apply = () => {
        pass.style.setProperty("--mx", `${state.x * 100}%`);
        pass.style.setProperty("--my", `${state.y * 100}%`);
        pass.style.setProperty("--ry", `${(state.x - .5) * 12}deg`);
        pass.style.setProperty("--rx", `${(.5 - state.y) * 8}deg`);
      };
      const sway = gsap.timeline({ repeat: -1, yoyo: true, onUpdate: apply })
        .fromTo(state, { x: .15, y: .3 }, { x: .85, y: .7, duration: 5, ease: "sine.inOut" });
      const move = event => {
        const r = pass.getBoundingClientRect();
        sway.pause();
        gsap.to(state, { x: (event.clientX - r.left) / r.width, y: (event.clientY - r.top) / r.height, duration: .4, overwrite: true, onUpdate: apply });
      };
      const leave = () => sway.resume();
      pass.addEventListener("pointermove", move);
      pass.addEventListener("pointerleave", leave);
      return () => { sway.kill(); pass.removeEventListener("pointermove", move); pass.removeEventListener("pointerleave", leave); };
    });
    mm.add(MOTION_OK, () => {
      const stub = root.current.querySelector(".passStub");
      gsap.set(stub, { transformOrigin: "0% 100%" });
      let torn = false;
      // En reposo, solo un amago: la matriz se despega un poco por el perforado y vuelve a su sitio.
      const idle = gsap.timeline({ repeat: -1, repeatDelay: 2.6, delay: .8, paused: true })
        .to(stub, { rotation: 2.5, duration: .16, ease: "power1.inOut", yoyo: true, repeat: 1 })
        .add(() => stub.classList.add("isTorn"))
        .to(stub, { rotation: 5, x: 3, y: -1, duration: .3, ease: "back.out(2)" })
        .to(stub, { rotation: 0, x: 0, y: 0, duration: .45, ease: "power3.out" }, "+=.25")
        .add(() => stub.classList.remove("isTorn"));
      const trigger = ScrollTrigger.create({ trigger: stub, start: "top 85%", end: "bottom 10%", onToggle: self => (self.isActive && !torn ? idle.play() : idle.pause()) });
      // Al apuntarse, la matriz se arranca del todo y cae: el billete queda usado.
      tear.current = () => {
        torn = true;
        idle.kill();
        trigger.kill();
        stub.classList.add("isTorn");
        gsap.timeline({ defaults: { overwrite: true } })
          .to(stub, { rotation: 3, duration: .12, ease: "power1.inOut", yoyo: true, repeat: 1 })
          .to(stub, { rotation: 16, x: 14, y: -6, duration: .4, ease: "back.out(2)" })
          .to(stub, { y: 240, x: 40, rotation: 38, opacity: 0, duration: .9, ease: "power2.in" }, "+=.2");
      };
      return () => { idle.kill(); trigger.kill(); tear.current = null; };
    });
    return () => mm.revert();
  }, { scope: root });

  const board = event => {
    event.preventDefault();
    const address = String(new FormData(event.currentTarget).get("email") || "").trim();
    if (!address) return;
    setPassenger(initials(address));
    tear.current?.();
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(b.subject)}&body=${encodeURIComponent(b.body(address))}`;
  };

  return <section className="passSection" id={id} ref={root} aria-labelledby={`${id}-title`}>
    <h2 id={`${id}-title`} className="gridTitle" data-reveal>{b.title}</h2>

    <div className="pass" role="img" aria-label={b.label}>
      <div className="passMain">
        <span className="passHolo" aria-hidden="true"/>
        <div className="passTop"><span>{b.kicker}</span><span>GA 006</span></div>
        <div className="passRoute">
          <div><strong>LSI</strong><small>Los Santos</small></div>
          <span className="passPath" aria-hidden="true"><i/><Icon name="arrow" size={18}/></span>
          <div><strong>VCI</strong><small>Vice City</small></div>
        </div>
        <dl className="passData">
          <div><dt>{b.flight}</dt><dd>GA 006</dd></div>
          <div><dt>{b.gate}</dt><dd>06</dd></div>
          <div><dt>{b.boards}</dt><dd>{b.tbc}</dd></div>
          <div><dt>{b.passenger}</dt><dd>{passenger || "—"}</dd></div>
        </dl>
      </div>
      <div className="passStub">
        <span className="passHolo" aria-hidden="true"/>
        <span className="passSeatLabel">{b.seat}</span>
        <strong className="passSeat">VI</strong>
        <span className="passCode" aria-hidden="true"/>
      </div>
    </div>

    {passenger
      ? <p className="passThanks" role="status">{b.thanks}</p>
      : <form className="passForm" onSubmit={board}>
          <label className="srOnly" htmlFor={`${id}-email`}>{b.email}</label>
          <input id={`${id}-email`} name="email" type="email" placeholder={b.placeholder} autoComplete="email" required/>
          <button className="button primaryButton" type="submit">{b.cta} <Icon name="arrow" size={16}/></button>
        </form>}
  </section>;
}

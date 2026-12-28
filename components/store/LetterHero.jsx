"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "../motion/gsap";
import { VI, GAME } from "../../data/drop";
import { READY_EVENT } from "./Loader";

const LETTERS = [["G", VI.sunset], ["E", VI.hero], ["N", VI.palms], ["T", VI.leonida], ["E", VI.portrait]];

// Portada: el nombre en letras enormes rellenas con Vice City. Entra letra a letra, respira y se aleja al hacer scroll.
export default function LetterHero({ count }) {
  const root = useRef(null);
  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      const letters = gsap.utils.toArray(".heroLetter");
      // Espera a que la cortina de entrada se abra; si ya está abierta (o no hay), arranca ahora.
      const intro = gsap.timeline({ defaults: { ease: "power4.out" }, paused: !document.documentElement.dataset.storeReady });
      const start = () => intro.play();
      window.addEventListener(READY_EVENT, start, { once: true });
      intro
        .fromTo(letters, { yPercent: 60, clipPath: "inset(100% 0 0 0)" }, { yPercent: 0, clipPath: "inset(0% 0 0 0)", duration: 1.3, stagger: 0.08 }, 0.1)
        .fromTo(".heroArts", { autoAlpha: 0, x: -14 }, { autoAlpha: 1, x: 0, duration: 0.8 }, 0.8)
        .fromTo(".dropHeroMeta > *, .dropScroll", { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.1 }, 0.7);
      gsap.set(".heroLetter", { clipPath: "inset(100% 0 0 0)" });
      // Las fotos se mueven despacio dentro de las letras, cada una a su ritmo.
      letters.forEach((letter, index) => gsap.to(letter, { backgroundPositionY: index % 2 ? "40%" : "60%", duration: 7 + index, ease: "sine.inOut", yoyo: true, repeat: -1 }));
      gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } })
        .to(".dropHeroWord", { yPercent: -18, scale: 0.92, autoAlpha: 0, ease: "none" }, 0)
        .to(".dropHeroMeta", { autoAlpha: 0, y: -20, ease: "none" }, 0);
      return () => window.removeEventListener(READY_EVENT, start);
    });
  }, { scope: root });

  return <section className="dropHero" ref={root} aria-label={`GENTE.ARTS, el drop de ${GAME.label}`}>
    <h1 className="dropHeroWord"><span className="srOnly">GENTE.ARTS</span>{LETTERS.map(([letter, image], index) => <span key={index} className="heroLetter" aria-hidden="true" style={{ "--img": `url(${image})` }}>{letter}</span>)}<span className="heroArts" aria-hidden="true">.ARTS</span></h1>
    <div className="dropHeroMeta"><span>{GAME.label}</span><strong>Scripts, mapeados y ropa para tu servidor</strong><span>{count} recursos · Reserva abierta</span></div>
    <a className="dropScroll" href="#hecho">Explorar</a>
  </section>;
}

"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "../motion/gsap";
import Logo from "../brand/Logo";
import { VI, GAME } from "../../data/drop";
import { READY_EVENT } from "./Loader";

const LETTERS = [["G", VI.sunset], ["E", VI.hero], ["N", VI.palms], ["T", VI.leonida], ["E", VI.portrait]];

/*
 * Portada: GENTE en letras enormes rellenas con Vice City y la dupla al lado. El fondo
 * sigue el tema. Entra letra a letra, las fotos respiran dentro y se aleja al hacer scroll.
 */
export default function LetterHero({ count }) {
  const root = useRef(null);
  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      const intro = gsap.timeline({ defaults: { ease: "power4.out" }, paused: !document.documentElement.dataset.storeReady });
      const start = () => intro.play();
      window.addEventListener(READY_EVENT, start, { once: true });
      gsap.set(".heroLetter", { clipPath: "inset(100% 0 0 0)" });
      intro
        .fromTo(".heroLetter", { yPercent: 60, clipPath: "inset(100% 0 0 0)" }, { yPercent: 0, clipPath: "inset(0% 0 0 0)", duration: 1.3, stagger: 0.08 }, 0.1)
        .fromTo(".heroArts", { autoAlpha: 0, x: -14 }, { autoAlpha: 1, x: 0, duration: 0.8 }, 0.8)
        .fromTo(".heroDupla", { autoAlpha: 0, x: 40 }, { autoAlpha: 1, x: 0, duration: 1.1 }, 0.6)
        .fromTo(".heroTop > *, .heroFoot > *", { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.08 }, 0.8);
      // Las fotos se mueven despacio dentro de las letras, cada una a su ritmo.
      gsap.utils.toArray(".heroLetter").forEach((letter, index) => gsap.to(letter, { backgroundPositionY: index % 2 ? "40%" : "60%", duration: 7 + index, ease: "sine.inOut", yoyo: true, repeat: -1 }));
      gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } })
        .to(".dropHeroWord", { yPercent: -14, autoAlpha: 0.2, ease: "none" }, 0)
        .to(".heroDupla", { yPercent: -8, ease: "none" }, 0);
      return () => window.removeEventListener(READY_EVENT, start);
    });
  }, { scope: root });

  return <section className="dropHero" ref={root} aria-label={`GENTE.ARTS, recursos para ${GAME.label}`}>
    <div className="heroTop"><span>{GAME.label} · Leonida</span><span>{count} productos · Reserva abierta</span></div>
    <h1 className="dropHeroWord"><span className="srOnly">GENTE.ARTS</span>{LETTERS.map(([letter, image], index) => <span key={index} className="heroLetter" aria-hidden="true" style={{ "--img": `url(${image})` }}>{letter}</span>)}<span className="heroArts" aria-hidden="true">.ARTS</span></h1>
    <Logo variant="silueta" x={60} title="" className="heroDupla"/>
    <div className="heroFoot">
      <p>Scripts, mapeados y ropa para tu servidor.</p>
      <a className="button primaryButton" href="#tienda">Ver productos <span aria-hidden="true">↓</span></a>
    </div>
  </section>;
}

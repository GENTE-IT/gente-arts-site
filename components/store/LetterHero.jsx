"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "../motion/gsap";
import { VI, GAME } from "../../data/drop";
import { READY_EVENT } from "./Loader";
import { useI18n } from "../I18nProvider";

// Las dos piezas del imagotipo oficial (public/brand/marca.svg), con su posición y tamaño dentro de él.
const PIECES = [
  { id: "word", mask: "/brand/wordmark.svg", position: "30% 60%" },
  { id: "dupla", mask: "/brand/silueta.svg", position: "50% 40%" },
];

/*
 * Portada: el imagotipo completo de la guía de marca (logotipo + silueta, sin alterar su composición)
 * relleno con la foto de Vice City al atardecer. El fondo sigue el tema. Cada pieza entra desde abajo,
 * la foto respira dentro y el conjunto se aleja al hacer scroll.
 */
export default function LetterHero() {
  const root = useRef(null);
  const { t } = useI18n();
  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      const intro = gsap.timeline({ defaults: { ease: "power4.out" }, paused: !document.documentElement.dataset.storeReady });
      const start = () => intro.play();
      window.addEventListener(READY_EVENT, start, { once: true });
      gsap.set(".heroPiece", { clipPath: "inset(100% 0 0 0)" });
      intro
        .fromTo(".heroPiece", { yPercent: 30, clipPath: "inset(100% 0 0 0)" }, { yPercent: 0, clipPath: "inset(0% 0 0 0)", duration: 1.3, stagger: 0.14 }, 0.1)
        .fromTo(".heroFoot > *", { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.08 }, 0.8);
      // La foto se mueve despacio dentro de cada pieza.
      gsap.utils.toArray(".heroPiece").forEach((piece, index) => gsap.to(piece, { backgroundPositionY: index ? "55%" : "70%", duration: 8 + index, ease: "sine.inOut", yoyo: true, repeat: -1 }));
      gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } })
        .to(".dropHeroWord", { yPercent: -14, autoAlpha: 0.2, ease: "none" }, 0);
      return () => window.removeEventListener(READY_EVENT, start);
    });
  }, { scope: root });

  return <section className="dropHero" ref={root} aria-label={t.hero.label(GAME.label)}>
    <h1 className="dropHeroWord"><span className="srOnly">GENTE.ARTS</span><span className="heroMark" aria-hidden="true">{PIECES.map(piece => <span key={piece.id} className={`heroPiece heroPiece-${piece.id}`} style={{ "--img": `url(${VI.sunset})`, "--mask": `url(${piece.mask})`, "--pos": piece.position }}/>)}</span></h1>
    <div className="heroFoot">
      <p>{t.hero.lead}</p>
      <a className="button primaryButton" href="#tienda">{t.hero.cta} <span aria-hidden="true">↓</span></a>
    </div>
  </section>;
}

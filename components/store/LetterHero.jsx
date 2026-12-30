"use client";

import { useId, useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "../motion/gsap";
import { VI } from "../../data/drop";
import { READY_EVENT } from "./Loader";
import { useI18n } from "../I18nProvider";

// Las dos piezas del imagotipo oficial (public/brand/marca.svg), con su posición y tamaño dentro de él.
const PIECES = [
  { id: "word", mask: "/brand/wordmark.svg", position: "30% 60%" },
  { id: "dupla", mask: "/brand/silueta.svg", position: "50% 40%" },
];
// Las fotos que van pasando dentro del imagotipo (la primera es la que se ve sin animación).
const IMAGES = [VI.sunset, "/assets/gta-v-hero.jpg", VI.hero, VI.leonida];

/*
 * Portada: el imagotipo completo de la guía de marca (logotipo + silueta, sin alterar su composición)
 * relleno con fotos que se funden una tras otra. El fondo sigue el tema. Cada pieza entra desde abajo
 * y el conjunto se aleja al hacer scroll. En lugar de un botón, un sello que gira lleva a los productos.
 */
export default function LetterHero() {
  const root = useRef(null);
  const ring = useId().replace(/:/g, "");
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
      gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } })
        .to(".dropHeroWord", { yPercent: -14, autoAlpha: 0.2, ease: "none" }, 0);
      return () => window.removeEventListener(READY_EVENT, start);
    });
  }, { scope: root });

  return <section className="dropHero" ref={root} aria-label={t.hero.label("GTA V")}>
    <h1 className="dropHeroWord"><span className="srOnly">GENTE.ARTS</span><span className="heroMark" aria-hidden="true">{PIECES.map(piece => <span key={piece.id} className={`heroPiece heroPiece-${piece.id}`} style={{ "--mask": `url(${piece.mask})`, "--pos": piece.position }}>
      {IMAGES.map((image, index) => <span key={image} className="heroImg" style={{ "--img": `url(${image})`, "--i": index }}/>)}
    </span>)}</span></h1>
    <div className="heroFoot">
      <p>{t.hero.lead}</p>
      <a className="heroSeal" href="#tienda" aria-label={t.hero.cta}>
        <svg className="heroSealRing" viewBox="0 0 120 120" aria-hidden="true"><defs><path id={ring} d="M60 60m-34 0a34 34 0 1 1 68 0a34 34 0 1 1-68 0"/></defs><text><textPath href={`#${ring}`} textLength="213" lengthAdjust="spacing">{`${t.hero.cta}\u00A0`}</textPath></text></svg>
        <span className="heroSealArrow" aria-hidden="true">↓</span>
      </a>
    </div>
  </section>;
}

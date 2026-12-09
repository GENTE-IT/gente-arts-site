"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "../motion/gsap";

const LETTERS = [["G", "/assets/products/skyline-villa.jpg"], ["E", "/assets/products/velocity-mechanic.jpg"], ["N", "/assets/products/pulse-dispatch.jpg"], ["T", "/assets/products/vespucci-social.jpg"], ["E", "/assets/products/urban-wear.jpg"]];

// Portada: el nombre en letras enormes rellenas con capturas de los recursos.
export default function LetterHero({ count }) {
  const root = useRef(null);
  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.timeline()
        .from(".heroLetter", { yPercent: 40, autoAlpha: 0, duration: 1.1, ease: "power4.out", stagger: 0.07 }, 0.1)
        .from(".heroArts", { autoAlpha: 0, x: -10, duration: 0.8 }, 0.7)
        .from(".dropHeroMeta > *, .dropScroll", { y: 14, autoAlpha: 0, duration: 0.8, stagger: 0.1 }, 0.6);
      gsap.to(".dropHeroWord", { yPercent: -14, autoAlpha: 0.2, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
    });
  }, { scope: root });

  return <section className="dropHero" ref={root} aria-label="GENTE.ARTS, el drop">
    <h1 className="dropHeroWord"><span className="srOnly">GENTE.ARTS</span>{LETTERS.map(([letter, image], index) => <span key={index} className="heroLetter" aria-hidden="true" style={{ "--img": `url(${image})` }}>{letter}</span>)}<span className="heroArts" aria-hidden="true">.ARTS</span></h1>
    <div className="dropHeroMeta"><span>Drop 01 · GTA V (FiveM)</span><strong>Scripts, mapeados y ropa para tu servidor</strong><span>{count} recursos · Tandas pequeñas</span></div>
    <a className="dropScroll" href="#hecho">Scroll</a>
  </section>;
}

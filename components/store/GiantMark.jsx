"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "../motion/gsap";

// Cierre: el nombre en contorno sube desde el borde y se rellena de tinta mientras llega el final de la página.
export default function GiantMark() {
  const root = useRef(null);
  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.fromTo(".giantWord", { yPercent: 40, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top 95%", end: "top 45%", scrub: true } });
      gsap.to(".giantFill", { width: "100%", ease: "none", scrollTrigger: { trigger: root.current, start: "top 60%", end: "bottom 100%", scrub: true } });
    });
  }, { scope: root });
  return <div className="giantMark" ref={root} aria-hidden="true"><span className="giantWord">GENTE.ARTS<i className="giantFill">GENTE.ARTS</i></span><small>Drop 01 · Leonida · Hecho en tandas pequeñas</small></div>;
}

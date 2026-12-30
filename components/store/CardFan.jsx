"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "../motion/gsap";
import { PANORAMA_SVG, PANORAMA_HEIGHT } from "./leonidaPanorama";
import { useI18n } from "../I18nProvider";

// Seis tarjetas, cada una con su trozo del panorama de Leonida.
const SCENES = 6;
const SLICE = 300;

// Presentación de GTA VI: las tarjetas salen de un mazo apilado y se abren en abanico;
// lo que se vende ahora (GTA V) está en Destacados.
export default function CardFan() {
  const root = useRef(null);
  const { t } = useI18n();
  const f = t.fan;
  const n = SCENES;
  const angle = index => (index - (n - 1) / 2) * 7;
  const lift = index => Math.abs(index - (n - 1) / 2) * 22;
  useGSAP(() => {
    const cards = gsap.utils.toArray(".fanCard");
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.set(cards, { rotation: 0, y: 140, scale: 0.9, autoAlpha: 0, transformOrigin: "50% 130%" });
      gsap.timeline({ scrollTrigger: { trigger: ".fan", start: "top 80%", once: true } })
        .to(cards, { autoAlpha: 1, y: 0, scale: 1, duration: 0.9, ease: "power3.out", stagger: { each: 0.06, from: "center" } }, 0)
        .to(cards, { rotation: i => angle(i), y: i => lift(i), duration: 1.1, ease: "back.out(1.4)", stagger: { each: 0.05, from: "center" } }, 0.35);
      // Un vaivén muy leve para que el abanico no se quede congelado.
      gsap.to(".fan", { rotation: 1.2, duration: 5, ease: "sine.inOut", yoyo: true, repeat: -1, transformOrigin: "50% 160%" });
    });
    mm.add("(prefers-reduced-motion: reduce)", () => { gsap.set(cards, { rotation: i => angle(i), y: i => lift(i) }); });
  }, { scope: root });
  return <section className="dropFan" id="gta-vi" ref={root} aria-labelledby="fan-title">
    <p className="fanKicker" data-reveal="fade">{f.soon}</p>
    <h2 id="fan-title" className="gridTitle" data-reveal>{f.title}</h2>
    <p className="fanLead" data-reveal>{f.lead}</p>
    <div className="fan" aria-hidden="true">
      {/* El dibujo se define una vez y cada tarjeta enseña su parte */}
      <svg className="fanDefs" width="0" height="0"><defs><g id="lp-panorama" dangerouslySetInnerHTML={{ __html: PANORAMA_SVG }}/></defs></svg>
      {Array.from({ length: n }, (_, i) => <div key={i} className="fanCard"><div className="fanInner">
        <svg viewBox={`${i * SLICE} 0 ${SLICE} ${PANORAMA_HEIGHT}`} preserveAspectRatio="xMidYMid slice"><use href="#lp-panorama"/></svg>
      </div></div>)}
    </div>
  </section>;
}

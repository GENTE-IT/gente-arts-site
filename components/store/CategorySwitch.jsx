"use client";

import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "../motion/gsap";
import Icon from "../Icon";
import StudioLink from "../StudioLink";
import Halftone from "../brand/Halftone";
import Rayas from "../brand/Rayas";
import { categories } from "../../data/products";

const LINES = {
  script: "Trabajos, inventario, avisos y garajes para que tu servidor funcione.",
  map: "Interiores y exteriores pensados para rolear.",
  clothing: "Prendas propias para que tu comunidad tenga estilo.",
};

/*
 * Lo que hacemos: una diapositiva por categoría, con su familia de color de la guía.
 * En escritorio la sección se fija y el scroll pasa de una categoría a otra; en móvil o con
 * «reducir movimiento» se ven las tres apiladas. El fondo es siempre el del tema.
 */
export default function CategorySwitch({ products }) {
  const root = useRef(null);
  const trigger = useRef(null);
  const previous = useRef(0);
  const [step, setStep] = useState(0);
  const steps = Object.entries(categories)
    .map(([id, category]) => ({ id, ...category, items: products.filter(product => product.category === id) }))
    .filter(item => item.items.length && LINES[item.id]);
  const n = steps.length;

  useGSAP(() => {
    gsap.matchMedia().add(`${MOTION_OK} and (min-width: 900px)`, () => {
      root.current.classList.add("isPinned");
      gsap.set(".catSlide", { autoAlpha: i => (i === 0 ? 1 : 0) });
      trigger.current = ScrollTrigger.create({
        trigger: root.current, start: "top top", end: `+=${n * 70}%`, pin: ".catStage", anticipatePin: 1,
        onUpdate: self => setStep(gsap.utils.clamp(0, n - 1, Math.floor(self.progress * n))),
      });
      return () => { root.current?.classList.remove("isPinned"); gsap.set(".catSlide", { clearProps: "all" }); trigger.current = null; };
    });
  }, { scope: root, dependencies: [n] });

  useGSAP(() => {
    if (!trigger.current) return;
    const direction = step >= previous.current ? 1 : -1;
    previous.current = step;
    gsap.utils.toArray(".catSlide").forEach((slide, i) => {
      if (i === step) {
        gsap.fromTo(slide, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, overwrite: "auto" });
        gsap.fromTo(slide.querySelector(".catWord"), { yPercent: 40 * direction, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.8, ease: "power4.out" });
        gsap.fromTo(slide.querySelectorAll(".catCopy > *"), { y: 16 * direction, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, stagger: 0.06, delay: 0.1, ease: "power3.out" });
        gsap.fromTo(slide.querySelector(".catPanel"), { scale: 0.94, rotate: 2 * direction, autoAlpha: 0 }, { scale: 1, rotate: 0, autoAlpha: 1, duration: 0.9, ease: "power3.out" });
      } else gsap.to(slide, { autoAlpha: 0, duration: 0.3, overwrite: "auto" });
    });
  }, { scope: root, dependencies: [step] });

  // Los indicadores llevan al tramo de scroll de cada categoría.
  const go = i => {
    const t = trigger.current;
    if (!t) return;
    window.scrollTo({ top: t.start + ((i + 0.5) / n) * (t.end - t.start), behavior: "smooth" });
  };

  return <section className="cats" id="categorias" ref={root} aria-labelledby="cats-title">
    <div className="catStage">
      <header className="catHead">
        <h2 id="cats-title" className="catTitle">Lo que hacemos</h2>
        <div className="catSteps" aria-label="Categorías">{steps.map((item, i) => <button key={item.id} type="button" className={i === step ? "isOn" : ""} style={{ "--tone": item.band }} onClick={() => go(i)} aria-current={i === step ? "step" : undefined}><i/>{item.plural}</button>)}</div>
      </header>
      <div className="catSlides">{steps.map((item, i) => <article key={item.id} className="catSlide" style={{ "--tone": item.band }} aria-hidden={trigger.current ? i !== step : undefined}>
        <div className="catCopy">
          <p className="catWord" aria-hidden="true">{item.plural}</p>
          <h3 className="srOnly">{item.plural}</h3>
          <p className="catLine">{LINES[item.id]}</p>
          <StudioLink className="button primaryButton" href={`/gta-v?cat=${item.id}#catalogo`}>Ver {item.plural.toLowerCase()} <Icon name="arrow" size={18}/></StudioLink>
        </div>
        <div className="catPanel">
          <Halftone corner color="var(--tone)"/>
          <span className="catCount">{String(item.items.length).padStart(2, "0")}</span>
          <Rayas size={36} color="var(--tone)"/>
          <ul className="catNames">{item.items.map(product => <li key={product.id}>{product.name}</li>)}</ul>
        </div>
      </article>)}</div>
    </div>
  </section>;
}

"use client";

import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "../motion/gsap";
import Media from "../Media";
import Icon from "../Icon";
import { money, useShop } from "../ShopProvider";
import { categoryOf } from "../../data/products";
import { GAME } from "../../data/drop";

// Un drop, tres categorías: el scroll pasa de mapeados a scripts y ropa; cambian fondo, etiqueta gigante y recurso.
export default function CategorySwitch({ steps }) {
  const root = useRef(null);
  const previous = useRef(0);
  const [step, setStep] = useState(0);
  const { add } = useShop();
  const n = steps.length;
  const product = steps[step];
  const category = categoryOf(product);

  useGSAP(() => {
    gsap.set(".switchSlide", { autoAlpha: (i) => i === 0 ? 1 : 0 });
    gsap.matchMedia().add(`${MOTION_OK} and (min-width: 900px)`, () => {
      ScrollTrigger.create({ trigger: root.current, start: "top top", end: `+=${n * 80}%`, pin: ".switchStage", anticipatePin: 1, onUpdate: self => setStep(gsap.utils.clamp(0, n - 1, Math.floor(self.progress * n))) });
    });
  }, { scope: root, dependencies: [n] });

  useGSAP(() => {
    const direction = step >= previous.current ? 1 : -1;
    previous.current = step;
    const slides = gsap.utils.toArray(".switchSlide");
    gsap.matchMedia().add(MOTION_OK, () => {
      slides.forEach((slide, i) => i === step
        ? gsap.fromTo(slide, { autoAlpha: 0, xPercent: 12 * direction, scale: 1.06 }, { autoAlpha: 1, xPercent: 0, scale: 1, duration: 0.8, ease: "power3.out", overwrite: "auto" })
        : gsap.to(slide, { autoAlpha: 0, xPercent: -8 * direction, duration: 0.5, ease: "power2.inOut", overwrite: "auto" }));
      gsap.fromTo(".switchGhost", { xPercent: 10 * direction, autoAlpha: 0 }, { xPercent: 0, autoAlpha: 1, duration: 0.9, ease: "power3.out", overwrite: "auto" });
      gsap.fromTo(".switchBuy > *", { y: 12 * direction, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.5, stagger: 0.05, ease: "power3.out", overwrite: "auto" });
    });
    gsap.matchMedia().add("(prefers-reduced-motion: reduce)", () => { gsap.set(slides, { autoAlpha: 0 }); gsap.set(slides[step], { autoAlpha: 1 }); });
  }, { scope: root, dependencies: [step] });

  return <section className="switch" id="pruebalo" ref={root}>
    <div className="switchStage" style={{ "--tone": product.tone }}>
      <span className="switchGhost" aria-hidden="true">{category.plural}</span>
      <div className="switchCopy"><p className="dropKicker">Pruébalo</p><h2>Un drop,<br/>tres categorías</h2><p>Haz scroll para pasar de mapeados a scripts y ropa. Todo preparado para {GAME.place}, con la misma licencia y el mismo soporte.</p></div>
      <div className="switchVisual">{steps.map(item => <div key={item.id} className="switchSlide" style={{ "--tone": item.tone }}><Media src={item.image} alt={item.name} sizes="(max-width: 900px) 100vw, 46vw" position={item.position}/></div>)}</div>
      <div className="switchBuy" key={product.id}><h3>{product.name}</h3><p className="switchFw"><i style={{ background: product.tone }}/>{category.label} · {GAME.label}</p><p className="switchPrice">{money(product.price)}</p><button className="button darkButton" onClick={() => add(product)}>Reservar {category.label.toLowerCase()} <Icon name="bag" size={18}/></button></div>
      <div className="switchDots" role="tablist" aria-label="Categoría">{steps.map((item, i) => <button key={item.id} role="tab" aria-selected={i === step} className={i === step ? "isOn" : ""} style={{ "--tone": item.tone }} onClick={() => setStep(i)} aria-label={categoryOf(item).plural}/>)}</div>
    </div>
  </section>;
}

"use client";

import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "../motion/gsap";
import Media from "../Media";
import Icon from "../Icon";
import { money, useShop } from "../ShopProvider";

const TONES = ["#2D6CB3", "#F3B43C", "#E04A3A"];

// Un recurso, varios frameworks: el scroll cambia el color de fondo y la etiqueta.
export default function FrameworkSwitch({ product }) {
  const root = useRef(null);
  const [step, setStep] = useState(0);
  const { add } = useShop();
  const steps = product.frameworks.map((name, i) => ({ name, tone: TONES[i % TONES.length] }));
  const n = steps.length;
  useGSAP(() => {
    gsap.matchMedia().add(`${MOTION_OK} and (min-width: 900px)`, () => {
      ScrollTrigger.create({ trigger: root.current, start: "top top", end: `+=${n * 80}%`, pin: ".switchStage", onUpdate: self => setStep(gsap.utils.clamp(0, n - 1, Math.floor(self.progress * n))) });
    });
  }, { scope: root, dependencies: [n] });
  const current = steps[step];
  const count = ["un", "dos", "tres", "cuatro"][n - 1] || n;

  return <section className="switch" id="pruebalo" ref={root}>
    <div className="switchStage" style={{ "--tone": current.tone }}>
      <span className="switchGhost" aria-hidden="true">{current.name}</span>
      <div className="switchCopy"><p className="dropKicker">Pruébalo</p><h2>Un script,<br/>{count} frameworks</h2><p>Haz scroll para cambiar de framework. El mismo recurso y la misma licencia: eliges el tuyo al instalar.</p></div>
      <div className="switchVisual"><Media src={product.image} alt={product.name} sizes="(max-width: 900px) 100vw, 46vw" position="50% 40%"/></div>
      <div className="switchBuy"><h3>{product.name}</h3><p className="switchFw"><i style={{ background: current.tone }}/>{current.name}</p><p className="switchPrice">{money(product.price)}</p><button className="button darkButton" onClick={() => add(product)}>Añadir {current.name} <Icon name="bag" size={18}/></button></div>
      <div className="switchDots" role="tablist" aria-label="Framework">{steps.map((item, i) => <button key={item.name} role="tab" aria-selected={i === step} className={i === step ? "isOn" : ""} style={{ "--tone": item.tone }} onClick={() => setStep(i)} aria-label={item.name}/>)}</div>
    </div>
  </section>;
}

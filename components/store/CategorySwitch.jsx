"use client";

import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "../motion/gsap";
import Media from "../Media";
import Icon from "../Icon";
import { useI18n } from "../I18nProvider";
import { useStore } from "./StoreProvider";

/*
 * Explora por categoría (recuperado de la primera versión): un producto destacado por categoría.
 * En escritorio la sección se fija y el scroll pasa de una categoría a otra; cambian la palabra
 * gigante en contorno, la imagen y el producto. En móvil o con «reducir movimiento», los puntos cambian de categoría.
 */
export default function CategorySwitch({ steps }) {
  const root = useRef(null);
  const trigger = useRef(null);
  const previous = useRef(0);
  const [step, setStep] = useState(0);
  const { t, money, category } = useI18n();
  const { openProduct } = useStore();
  const n = steps.length;
  const product = steps[step];
  const current = category(product);

  useGSAP(() => {
    gsap.set(".switchSlide", { autoAlpha: i => (i === 0 ? 1 : 0) });
    gsap.matchMedia().add(`${MOTION_OK} and (min-width: 900px)`, () => {
      trigger.current = ScrollTrigger.create({ trigger: root.current, start: "top top", end: `+=${n * 80}%`, pin: ".switchStage", anticipatePin: 1, onUpdate: self => setStep(gsap.utils.clamp(0, n - 1, Math.floor(self.progress * n))) });
      return () => { trigger.current = null; };
    });
  }, { scope: root, dependencies: [n] });

  useGSAP(() => {
    const direction = step >= previous.current ? 1 : -1;
    previous.current = step;
    const slides = gsap.utils.toArray(".switchSlide");
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      slides.forEach((slide, i) => (i === step
        ? gsap.fromTo(slide, { autoAlpha: 0, xPercent: 12 * direction, scale: 1.06 }, { autoAlpha: 1, xPercent: 0, scale: 1, duration: 0.8, ease: "power3.out", overwrite: "auto" })
        : gsap.to(slide, { autoAlpha: 0, xPercent: -8 * direction, duration: 0.5, ease: "power2.inOut", overwrite: "auto" })));
      gsap.fromTo(".switchGhost", { x: 80 * direction, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.9, ease: "power3.out", overwrite: "auto" });
      gsap.fromTo(".switchBuy > *", { y: 12 * direction, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.5, stagger: 0.05, ease: "power3.out", overwrite: "auto" });
    });
    mm.add("(prefers-reduced-motion: reduce)", () => { gsap.set(slides, { autoAlpha: 0 }); gsap.set(slides[step], { autoAlpha: 1 }); });
  }, { scope: root, dependencies: [step] });

  // Con la sección fijada, los puntos llevan al tramo de scroll de cada categoría; si no, cambian directamente.
  const go = i => {
    const tr = trigger.current;
    if (!tr) { setStep(i); return; }
    window.scrollTo({ top: tr.start + ((i + 0.5) / n) * (tr.end - tr.start), behavior: "smooth" });
  };

  return <section className="switch" id="categorias" ref={root} aria-labelledby="switch-title">
    <div className="switchStage" style={{ "--tone": product.tone }}>
      <span className="switchGhost" aria-hidden="true">{current.plural}</span>
      <h2 id="switch-title" className="switchTitle">{t.switch.title}</h2>
      <div className="switchVisual">
        {steps.map(item => <div key={item.id} className="switchSlide"><Media src={item.image} alt={item.name} sizes="(max-width: 900px) 100vw, 34vw" position={item.position}/></div>)}
      </div>
      <div className="switchBuy" key={product.id}>
        <h3>{product.name}</h3>
        <p className="switchMeta"><i/>{current.label} · {product.gameLabel}</p>
        <p className="switchLine">{t.switch.lines[product.category]}</p>
        <p className="switchPrice">{money(product.price)}</p>
        <button type="button" className="button primaryButton" onClick={() => openProduct(product.id)}>{t.switch.view(current.label)} <Icon name="arrow" size={18}/></button>
      </div>
      <div className="switchDots" role="tablist" aria-label={t.switch.label}>{steps.map((item, i) => <button key={item.id} type="button" role="tab" aria-selected={i === step} className={i === step ? "isOn" : ""} style={{ "--tone": item.tone }} onClick={() => go(i)} aria-label={category(item).plural}/>)}</div>
    </div>
  </section>;
}

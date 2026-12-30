"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "../motion/gsap";
import ProductCover from "./ProductCover";
import Rayas from "../brand/Rayas";
import Icon from "../Icon";
import { useShop } from "../ShopProvider";
import { useI18n } from "../I18nProvider";
import { GAME } from "../../data/drop";
import { useStore } from "./StoreProvider";

/*
 * Ficha fijada: el scroll recorre los recursos uno a uno; miniaturas y flechas también.
 * Todas las imágenes están montadas y apiladas, así el cambio es un fundido sin recargas.
 */
export default function Showcase({ products }) {
  const root = useRef(null);
  const previous = useRef(1);
  const [index, setIndex] = useState(1);
  const { add } = useShop();
  const { openProduct } = useStore();
  const n = products.length;
  const product = products[index];
  const { t, money, category: categoryOf, describe } = useI18n();
  const category = categoryOf(product);
  const text = describe(product);

  useGSAP(() => {
    gsap.set(".showcaseSlide", { autoAlpha: (i) => i === 1 ? 1 : 0 });
    gsap.matchMedia().add(`${MOTION_OK} and (min-width: 900px)`, () => {
      ScrollTrigger.create({ trigger: root.current, start: "top top", end: `+=${n * 70}%`, pin: ".showcaseStage", anticipatePin: 1, onUpdate: self => setIndex(gsap.utils.clamp(0, n - 1, Math.floor(self.progress * n))) });
    });
  }, { scope: root, dependencies: [n] });

  useGSAP(() => {
    const direction = index >= previous.current ? 1 : -1;
    const slides = gsap.utils.toArray(".showcaseSlide");
    const next = slides[index];
    const last = slides[previous.current];
    previous.current = index;
    if (!next) return;
    gsap.matchMedia().add(MOTION_OK, () => {
      // Se ocultan todas menos la nueva (no solo la anterior): con un scroll rápido el índice salta
      // varias posiciones y una portada intermedia podía quedarse visible encima.
      slides.forEach(slide => { if (slide !== next) gsap.to(slide, { autoAlpha: 0, scale: slide === last ? 1.04 : 1, yPercent: slide === last ? -4 * direction : 0, duration: slide === last ? 0.55 : 0.2, ease: "power2.inOut", overwrite: "auto" }); });
      gsap.fromTo(next, { autoAlpha: 0, scale: 1.08, yPercent: 8 * direction }, { autoAlpha: 1, scale: 1, yPercent: 0, duration: 0.8, ease: "power3.out", overwrite: "auto" });
      gsap.fromTo(".showcaseCopy > *", { autoAlpha: 0, y: 14 * direction }, { autoAlpha: 1, y: 0, duration: 0.55, ease: "power3.out", stagger: 0.045, overwrite: "auto" });
    });
    gsap.matchMedia().add("(prefers-reduced-motion: reduce)", () => { gsap.set(slides, { autoAlpha: 0 }); gsap.set(next, { autoAlpha: 1 }); });
  }, { scope: root, dependencies: [index] });

  useEffect(() => { ScrollTrigger.refresh(); }, []);
  const go = next => setIndex((next + n) % n);

  return <section className="showcase" id="ficha" ref={root}>
    <div className="showcaseStage">
      <div className="showcaseVisual" style={{ "--tone": product.tone }} data-cursor="Ver" onClick={() => openProduct(product.id)}>
        {products.map(item => <div key={item.id} className="showcaseSlide" style={{ "--tone": item.tone }}><ProductCover product={item} size="lg"/></div>)}
      </div>
      <div className="showcaseCopy" key={product.id}>
        <p className="showcaseCat" style={{ "--cover": category.band }}><Rayas size={16}/>{category.label}</p>
        <h2 className="showcaseName">{product.name}</h2>
        <p className="showcasePrice"><strong>{money(product.price)}</strong></p>
        <p className="showcaseDesc">{text.description}</p>
        <ul className="showcaseList" aria-label={t.showcase.includes}>{text.features.filter(item => !/ESX|QBCore|FiveM/i.test(item)).slice(0, 3).map(item => <li key={item}>{item}</li>)}</ul>
        <p className="showcaseMeta">v{product.version} · {t.showcase.delivery(GAME.label)}</p>
        <button className="button primaryButton showcaseAdd" onClick={() => add(product)}>{t.showcase.reserve} · {money(product.price)} <Icon name="bag" size={18}/></button>
      </div>
      <nav className="showcaseNav" aria-label={t.showcase.all}>
        <button className="iconButton" onClick={() => go(index - 1)} aria-label={t.showcase.previous}><Icon name="back" size={18}/></button>
        <div role="tablist">{products.map((item, i) => <button key={item.id} role="tab" aria-selected={i === index} className={`showcaseTab ${i === index ? "isOn" : ""}`} style={{ "--tone": item.tone }} onClick={() => setIndex(i)} aria-label={item.name}><ProductCover product={item} size="sm"/></button>)}</div>
        <button className="iconButton" onClick={() => go(index + 1)} aria-label={t.showcase.next}><Icon name="arrow" size={18}/></button>
      </nav>
    </div>
  </section>;
}

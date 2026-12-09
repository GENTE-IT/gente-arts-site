"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "../motion/gsap";
import Media from "../Media";
import Icon from "../Icon";
import { money, useShop } from "../ShopProvider";
import { categoryOf } from "../../data/products";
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
  const category = categoryOf(product);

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
      if (last && last !== next) gsap.to(last, { autoAlpha: 0, scale: 1.04, yPercent: -4 * direction, duration: 0.55, ease: "power2.inOut" });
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
        {products.map(item => <div key={item.id} className="showcaseSlide" style={{ "--tone": item.tone }}><Media src={item.image} alt={item.name} sizes="(max-width: 900px) 100vw, 50vw" position={item.position}/></div>)}
        <span className="showcaseCount" aria-hidden="true">{String(index + 1).padStart(2, "0")}<small>/{String(n).padStart(2, "0")}</small></span>
      </div>
      <div className="showcaseCopy" key={product.id}>
        <p className="dropKicker"><strong>{String(index + 1).padStart(2, "0")}</strong> / {String(n).padStart(2, "0")} · {category.plural} · {GAME.label}</p>
        <h2 className="showcaseName">{product.name.split(" ").map(word => <span key={word}>{word}</span>)}</h2>
        <p className="showcasePrice"><strong>{money(product.price)}</strong><span>★ {product.rating} · {product.reviews} reseñas</span></p>
        <p className="showcaseDesc">{product.description}</p>
        <p className="dropLabel">Incluye</p>
        <ul className="chips chipsStatic" aria-label="Qué incluye">{product.features.filter(item => !/ESX|QBCore|FiveM/i.test(item)).slice(0, 3).map(item => <li key={item} className="chip">{item}</li>)}</ul>
        <p className="dropLabel">Versión · <span>{product.version}</span> · Entrega · <span>al lanzamiento de {GAME.label}</span></p>
        <p className="showcaseMeta">{product.resource} · {GAME.place}</p>
        <button className="button darkButton showcaseAdd" onClick={() => add(product)}>Reservar · {money(product.price)} <Icon name="bag" size={18}/></button>
      </div>
      <nav className="showcaseNav" aria-label="Todos los recursos">
        <button className="iconButton" onClick={() => go(index - 1)} aria-label="Recurso anterior"><Icon name="back" size={18}/></button>
        <div role="tablist">{products.map((item, i) => <button key={item.id} role="tab" aria-selected={i === index} className={`showcaseTab ${i === index ? "isOn" : ""}`} style={{ "--tone": item.tone }} onClick={() => setIndex(i)} aria-label={item.name}><Media src={item.image} alt="" sizes="72px" position={item.position}/></button>)}</div>
        <button className="iconButton" onClick={() => go(index + 1)} aria-label="Siguiente recurso"><Icon name="arrow" size={18}/></button>
      </nav>
    </div>
  </section>;
}

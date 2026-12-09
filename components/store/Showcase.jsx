"use client";

import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "../motion/gsap";
import Media from "../Media";
import Icon from "../Icon";
import { money, useShop } from "../ShopProvider";
import { categoryOf } from "../../data/products";

// Ficha fijada: el scroll recorre los recursos uno a uno; las miniaturas y las flechas también.
export default function Showcase({ products }) {
  const root = useRef(null);
  const [index, setIndex] = useState(1);
  const [choice, setChoice] = useState(null);
  const { add } = useShop();
  const n = products.length;
  const product = products[index];
  const category = categoryOf(product);
  const framework = choice && product.frameworks.includes(choice) ? choice : product.frameworks[0];

  useGSAP(() => {
    gsap.matchMedia().add(`${MOTION_OK} and (min-width: 900px)`, () => {
      ScrollTrigger.create({ trigger: root.current, start: "top top", end: `+=${n * 70}%`, pin: ".showcaseStage", onUpdate: self => setIndex(gsap.utils.clamp(0, n - 1, Math.floor(self.progress * n))) });
    });
  }, { scope: root, dependencies: [n] });
  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.fromTo(".showcaseVisual .media, .showcaseCopy > *", { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.04, overwrite: "auto" });
    });
  }, { scope: root, dependencies: [index] });

  const go = next => setIndex((next + n) % n);
  return <section className="showcase" id="ficha" ref={root}>
    <div className="showcaseStage">
      <div className="showcaseVisual" style={{ "--tone": product.tone }}><Media key={product.id} src={product.image} alt={product.name} sizes="(max-width: 900px) 100vw, 50vw" position="50% 40%"/></div>
      <div className="showcaseCopy">
        <p className="dropKicker"><strong>{String(index + 1).padStart(2, "0")}</strong> / {String(n).padStart(2, "0")} · {category.plural} · {product.featured ? "Destacado" : "En el drop"}</p>
        <h2 className="showcaseName">{product.name.split(" ").map(word => <span key={word}>{word}</span>)}</h2>
        <p className="showcasePrice"><strong>{money(product.price)}</strong><span>★ {product.rating} · {product.reviews} reseñas</span></p>
        <p className="showcaseDesc">{product.description}</p>
        <p className="dropLabel">Framework</p>
        <div className="chips" role="radiogroup" aria-label="Framework">{product.frameworks.map(item => <button key={item} role="radio" aria-checked={item === framework} className={`chip ${item === framework ? "isOn" : ""}`} onClick={() => setChoice(item)}>{item}</button>)}</div>
        <p className="dropLabel">Versión · <span>{product.version}</span></p>
        <p className="showcaseMeta">{product.resource} · {product.dependencies[0] === "Ninguna" ? "Sin dependencias" : `Requiere ${product.dependencies.join(", ")}`}</p>
        <button className="button darkButton showcaseAdd" onClick={() => add(product)}>Añadir a la cesta · {money(product.price)} <Icon name="bag" size={18}/></button>
      </div>
      <nav className="showcaseNav" aria-label="Todos los recursos">
        <button className="iconButton" onClick={() => go(index - 1)} aria-label="Recurso anterior"><Icon name="back" size={18}/></button>
        <div role="tablist">{products.map((item, i) => <button key={item.id} role="tab" aria-selected={i === index} className={`showcaseTab ${i === index ? "isOn" : ""}`} style={{ "--tone": item.tone }} onClick={() => setIndex(i)} aria-label={item.name}><Media src={item.image} alt="" sizes="72px"/></button>)}</div>
        <button className="iconButton" onClick={() => go(index + 1)} aria-label="Siguiente recurso"><Icon name="arrow" size={18}/></button>
      </nav>
    </div>
  </section>;
}

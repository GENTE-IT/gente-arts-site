"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP, MOTION_OK } from "../motion/gsap";
import Media from "../Media";
import StudioLink from "../StudioLink";
import Title from "./Title";
import { money, useShop } from "../ShopProvider";
import { categories, categoryOf } from "../../data/products";
import { GAME } from "../../data/drop";

const filters = [["all", "Todo"], ...Object.entries(categories).map(([value, category]) => [value, category.plural])];

// Tienda en rejilla con filtros por categoría; las tarjetas entran escalonadas al aparecer y al cambiar de filtro.
export default function DropGrid({ products }) {
  const root = useRef(null);
  const [filter, setFilter] = useState("all");
  const { add, cart } = useShop();
  const visible = products.filter(product => filter === "all" || product.category === filter);

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.from(".gridCard", { y: 40, autoAlpha: 0, duration: 0.8, ease: "power3.out", stagger: 0.07, overwrite: "auto", scrollTrigger: { trigger: ".gridItems", start: "top 85%", once: true } });
    });
  }, { scope: root, dependencies: [filter] });

  return <section className="dropGrid" id="tienda" ref={root}>
    <header className="gridHead">
      <Title small="Todo lo que hay" data-reveal>En el drop</Title>
      <div className="chips" role="tablist" aria-label="Categorías" data-reveal>{filters.map(([value, label]) => <button key={value} role="tab" aria-selected={filter === value} className={`chip ${filter === value ? "isOn" : ""}`} onClick={() => setFilter(value)}>{label}</button>)}</div>
    </header>
    <div className="gridItems" key={filter}>
      {visible.map(product => <article key={product.id} className="gridCard" style={{ "--tone": product.tone }}>
        <StudioLink href={`/gta-v?p=${product.id}`} className="gridVisual" aria-label={product.name}><Media src={product.image} alt="" sizes="(max-width: 700px) 50vw, 25vw" position={product.position}/></StudioLink>
        <button className="gridAdd" onClick={() => add(product)} aria-label={`Reservar ${product.name}`}>{cart.includes(product.id) ? "Reservado" : "Reservar"}<i aria-hidden="true">+</i></button>
        <div className="gridInfo"><strong>{product.name}</strong><em>{money(product.price)}</em><small>{categoryOf(product).label} · {GAME.label} · v{product.version}</small></div>
      </article>)}
    </div>
    {!visible.length && <p className="gridEmpty">Todavía no hay recursos en esta categoría. Están en preparación.</p>}
  </section>;
}

"use client";

import { useState } from "react";
import Media from "../Media";
import StudioLink from "../StudioLink";
import Title from "./Title";
import { money, useShop } from "../ShopProvider";
import { categories, categoryOf } from "../../data/products";

const filters = [["all", "Todo"], ...Object.entries(categories).map(([value, category]) => [value, category.plural])];

// Tienda en rejilla con filtros por categoría y el botón de añadir al pasar por encima.
export default function DropGrid({ products }) {
  const [filter, setFilter] = useState("all");
  const { add, cart } = useShop();
  const visible = products.filter(product => filter === "all" || product.category === filter);
  return <section className="dropGrid" id="tienda">
    <header className="gridHead">
      <Title small="Todo lo que hay" data-reveal>En el drop</Title>
      <div className="chips" role="tablist" aria-label="Categorías">{filters.map(([value, label]) => <button key={value} role="tab" aria-selected={filter === value} className={`chip ${filter === value ? "isOn" : ""}`} onClick={() => setFilter(value)}>{label}</button>)}</div>
    </header>
    <div className="gridItems" key={filter}>
      {visible.map(product => <article key={product.id} className="gridCard" style={{ "--tone": product.tone }}>
        <StudioLink href={`/gta-v?p=${product.id}`} className="gridVisual" aria-label={product.name}><Media src={product.image} alt="" sizes="(max-width: 700px) 50vw, 25vw" position="50% 40%"/></StudioLink>
        <button className="gridAdd" onClick={() => add(product)} aria-label={`Añadir ${product.name}`}>{cart.includes(product.id) ? "En la cesta" : `Añadir ${product.frameworks[0]}`}<i aria-hidden="true">+</i></button>
        <div className="gridInfo"><strong>{product.name}</strong><em>{money(product.price)}</em><small>{categoryOf(product).label} · {product.frameworks.join(" / ")}</small></div>
      </article>)}
    </div>
    {!visible.length && <p className="gridEmpty">Todavía no hay recursos en esta categoría. Están en preparación.</p>}
  </section>;
}

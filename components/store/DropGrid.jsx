"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, Flip, ScrollTrigger, useGSAP, MOTION_OK } from "../motion/gsap";
import ProductCover from "./ProductCover";
import StudioLink from "../StudioLink";
import Icon from "../Icon";
import { money, useShop } from "../ShopProvider";
import { categories, categoryOf } from "../../data/products";
import { useStore } from "./StoreProvider";

const filters = [["all", "Todo"], ...Object.entries(categories).map(([value, category]) => [value, category.plural])];

// Destacados de la portada en rejilla, con filtros por las categorías que tienen productos. Las tarjetas entran escalonadas y, al filtrar, se recolocan con Flip en lugar de reaparecer.
export default function DropGrid({ products }) {
  const root = useRef(null);
  const flip = useRef(null);
  const [filter, setFilter] = useState("all");
  const { add, cart } = useShop();
  const { openProduct } = useStore();
  const shown = product => filter === "all" || product.category === filter;
  const visible = products.filter(shown);

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.from(".gridCard:not([hidden])", { y: 40, autoAlpha: 0, duration: 0.8, ease: "power3.out", stagger: 0.07, scrollTrigger: { trigger: ".gridItems", start: "top 85%", once: true } });
    });
  }, { scope: root });

  useGSAP(() => {
    if (!flip.current) return;
    const state = flip.current;
    flip.current = null;
    gsap.matchMedia().add(MOTION_OK, () => {
      Flip.from(state, {
        targets: ".gridCard", duration: 0.7, ease: "power3.inOut", absolute: true, stagger: 0.015, onComplete: () => ScrollTrigger.refresh(),
        onEnter: elements => gsap.fromTo(elements, { autoAlpha: 0, y: 30, scale: 0.94 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.6, ease: "power3.out", stagger: 0.04 }),
        onLeave: elements => gsap.to(elements, { autoAlpha: 0, scale: 0.9, duration: 0.35, ease: "power2.in" }),
      });
    });
  }, { scope: root, dependencies: [filter] });

  // La rejilla cambia de alto al filtrar y la ficha fijada que viene después debe recalcular su recorrido
  // (aquí sin animación; con ella, al terminar Flip, porque mientras dura las tarjetas van en absoluto).
  useEffect(() => { const frame = requestAnimationFrame(() => ScrollTrigger.refresh()); return () => cancelAnimationFrame(frame); }, [filter]);

  // Antes de medir, se cierra cualquier animación en curso sobre las tarjetas para que Flip parta de su sitio real.
  const pick = value => { if (value === filter) return; gsap.killTweensOf(".gridCard"); gsap.set(".gridCard", { clearProps: "all" }); flip.current = Flip.getState(".gridCard"); setFilter(value); };

  return <section className="dropGrid" id="tienda" ref={root}>
    <header className="gridHead">
      <div className="gridTitleRow" data-reveal><h2 className="gridTitle">Destacados</h2><StudioLink className="textLink" href="/gta-v#catalogo">Ver todo el catálogo <Icon name="arrow" size={18}/></StudioLink></div>
      <div className="chips" role="tablist" aria-label="Categorías" data-reveal>{filters.filter(([value]) => value === "all" || products.some(product => product.category === value)).map(([value, label]) => <button key={value} role="tab" aria-selected={filter === value} className={`chip ${filter === value ? "isOn" : ""}`} onClick={() => pick(value)}>{label}</button>)}</div>
    </header>
    <div className="gridItems">
      {products.map(product => <article key={product.id} className="gridCard" data-flip-id={product.id} hidden={!shown(product)} style={{ "--tone": product.tone }}>
        <button type="button" className="gridVisual" data-cursor="Ver" onClick={() => openProduct(product.id)} aria-label={`Ver ${product.name}`}><ProductCover product={product}/></button>
        <button className="gridAdd" onClick={() => add(product)} aria-label={`Reservar ${product.name}`}>{cart.includes(product.id) ? "Reservado" : "Reservar"}<i aria-hidden="true">+</i></button>
        <div className="gridInfo"><strong>{product.name}</strong><em>{money(product.price)}</em><small>{categoryOf(product).label} · v{product.version}</small></div>
      </article>)}
    </div>
    {!visible.length && <p className="gridEmpty">Todavía no hay recursos en esta categoría. Están en preparación.</p>}
  </section>;
}

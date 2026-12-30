"use client";

import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "../motion/gsap";
import ProductCover from "./ProductCover";
import StudioLink from "../StudioLink";
import Icon from "../Icon";
import { categories } from "../../data/products";
import { useI18n } from "../I18nProvider";
import { useStore } from "./StoreProvider";


// Destacados de la portada en rejilla. «Todo» enseña los destacados; cada categoría, todos sus productos.
// Las tarjetas entran escalonadas; al filtrar, salen con un fundido corto y entran las del nuevo filtro.
export default function DropGrid({ products }) {
  const root = useRef(null);
  const [filter, setFilter] = useState("all");
  const { openProduct } = useStore();
  const { t, money, category } = useI18n();
  const filters = [["all", t.grid.all], ...Object.keys(categories).map(value => [value, t.categories[value].plural])];
  const shown = product => (filter === "all" ? product.featured : product.category === filter);
  const visible = products.filter(shown);

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.from(".gridCard:not([hidden])", { y: 40, autoAlpha: 0, duration: 0.8, ease: "power3.out", stagger: 0.07, scrollTrigger: { trigger: ".gridItems", start: "top 85%", once: true } });
    });
  }, { scope: root });

  // Al filtrar: las tarjetas visibles se desvanecen, cambia el filtro y las nuevas entran escalonadas.
  // Sin recolocar ni animar alturas, para que el cambio sea limpio.
  const busy = useRef(false);
  const changed = useRef(false);
  useGSAP(() => {
    if (!changed.current) return;
    changed.current = false;
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.fromTo(".gridCard:not([hidden])", { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.36, ease: "power2.out", stagger: 0.04, clearProps: "all" });
    });
    ScrollTrigger.refresh();
  }, { scope: root, dependencies: [filter] });

  const pick = value => {
    if (value === filter || busy.current) return;
    const apply = () => { busy.current = false; changed.current = true; setFilter(value); };
    if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches) { apply(); return; }
    busy.current = true;
    gsap.to(root.current.querySelectorAll(".gridCard:not([hidden])"), { autoAlpha: 0, y: -8, duration: 0.18, ease: "power1.in", onComplete: apply });
  };

  return <section className="dropGrid" id="tienda" ref={root}>
    <header className="gridHead">
      <div className="gridTitleRow" data-reveal><h2 className="gridTitle">{t.grid.title}</h2><StudioLink className="textLink" href="/gta-v#catalogo">{t.grid.seeAll} <Icon name="arrow" size={18}/></StudioLink></div>
      <div className="chips" role="tablist" aria-label={t.grid.categories} data-reveal>{filters.filter(([value]) => value === "all" || products.some(product => product.category === value)).map(([value, label]) => <button key={value} role="tab" aria-selected={filter === value} className={`chip ${filter === value ? "isOn" : ""}`} onClick={() => pick(value)}>{label}</button>)}</div>
    </header>
    <div className="gridItems">
      {products.map(product => <article key={product.id} className="gridCard" data-flip-id={product.id} hidden={!shown(product)} style={{ "--tone": product.tone }}>
        <button type="button" className="gridVisual" data-cursor={t.grid.cursor} onClick={() => openProduct(product.id)} aria-label={t.grid.view(product.name)}><ProductCover product={product}/></button>
        <span className="gridGame">{product.gameLabel}</span>
        <div className="gridInfo"><strong>{product.name}</strong><em>{money(product.price)}</em><small>{category(product).label} · v{product.version}</small></div>
      </article>)}
    </div>
    {!visible.length && <p className="gridEmpty">{t.grid.empty}</p>}
  </section>;
}

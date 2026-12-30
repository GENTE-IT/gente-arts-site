"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, Flip, ScrollTrigger, useGSAP, MOTION_OK } from "../motion/gsap";
import ProductCover from "./ProductCover";
import StudioLink from "../StudioLink";
import Icon from "../Icon";
import { useShop } from "../ShopProvider";
import { categories } from "../../data/products";
import { useI18n } from "../I18nProvider";
import { useStore } from "./StoreProvider";


// Destacados de la portada en rejilla. «Todo» enseña los destacados; cada categoría, todos sus productos.
// Las tarjetas entran escalonadas y, al filtrar, se recolocan con Flip; la rejilla anima su alto para que la página no salte.
export default function DropGrid({ products }) {
  const root = useRef(null);
  const flip = useRef(null);
  const lastHeight = useRef(0);
  const [filter, setFilter] = useState("all");
  const { add, cart } = useShop();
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

  useGSAP(() => {
    if (!flip.current) return;
    const state = flip.current;
    flip.current = null;
    const box = root.current.querySelector(".gridItems");
    gsap.matchMedia().add(MOTION_OK, () => {
      // Con las tarjetas en absoluto la rejilla se quedaría sin alto y todo lo de debajo subiría de golpe:
      // se fija el alto de antes y se anima hasta el nuevo.
      const to = box.offsetHeight;
      gsap.fromTo(box, { height: lastHeight.current }, { height: to, duration: 0.7, ease: "power3.inOut", clearProps: "height" });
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
  const pick = value => { if (value === filter) return; const box = root.current.querySelector(".gridItems"); gsap.killTweensOf([".gridCard", box]); gsap.set(".gridCard", { clearProps: "all" }); gsap.set(box, { clearProps: "height" }); lastHeight.current = box.offsetHeight; flip.current = Flip.getState(".gridCard"); setFilter(value); };

  return <section className="dropGrid" id="tienda" ref={root}>
    <header className="gridHead">
      <div className="gridTitleRow" data-reveal><h2 className="gridTitle">{t.grid.title}</h2><StudioLink className="textLink" href="/gta-v#catalogo">{t.grid.seeAll} <Icon name="arrow" size={18}/></StudioLink></div>
      <div className="chips" role="tablist" aria-label={t.grid.categories} data-reveal>{filters.filter(([value]) => value === "all" || products.some(product => product.category === value)).map(([value, label]) => <button key={value} role="tab" aria-selected={filter === value} className={`chip ${filter === value ? "isOn" : ""}`} onClick={() => pick(value)}>{label}</button>)}</div>
    </header>
    <div className="gridItems">
      {products.map(product => <article key={product.id} className="gridCard" data-flip-id={product.id} hidden={!shown(product)} style={{ "--tone": product.tone }}>
        <button type="button" className="gridVisual" data-cursor="Ver" onClick={() => openProduct(product.id)} aria-label={t.grid.view(product.name)}><ProductCover product={product}/></button>
        <button className="gridAdd" onClick={() => add(product)} aria-label={t.grid.reserveName(product.name)}>{cart.includes(product.id) ? t.grid.reserved : t.grid.reserve}<i aria-hidden="true">+</i></button>
        <div className="gridInfo"><strong>{product.name}</strong><em>{money(product.price)}</em><small>{category(product).label} · v{product.version}</small></div>
      </article>)}
    </div>
    {!visible.length && <p className="gridEmpty">{t.grid.empty}</p>}
  </section>;
}

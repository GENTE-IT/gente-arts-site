"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP, MOTION_OK } from "../motion/gsap";
import Dialog from "../Dialog";
import ProductCover from "./ProductCover";
import Icon from "../Icon";
import StudioLink from "../StudioLink";
import { formatDate } from "../../data/products";
import { useShop } from "../ShopProvider";
import { useI18n } from "../I18nProvider";

/*
 * Vista de producto a pantalla completa, sin salir de la tienda: fondo teñido con el color
 * del recurso sobre cristal, imagen grande, datos, reserva y miniaturas. Las flechas del teclado cambian de recurso.
 * Bajando dentro de la misma vista: descripción, instalación y cambios, y el recuadro de GENTE Studio.
 */
export default function ProductView({ products, id, onClose }) {
  const root = useRef(null);
  const previous = useRef(null);
  const [index, setIndex] = useState(Math.max(0, products.findIndex(product => product.id === id)));
  const { add, cart, openCart } = useShop();
  const [note, setNote] = useState(null);
  const n = products.length;
  const product = products[index];
  const { t, money, category: categoryOf, describe } = useI18n();
  const category = categoryOf(product);
  const text = describe(product);
  const reserved = cart.includes(product.id);
  const go = next => setIndex((next + n) % n);
  const [tab, setTab] = useState("description");
  const scroller = useRef(null);
  // Al cambiar de producto se vuelve arriba y a la primera pestaña.
  useEffect(() => { setTab("description"); scroller.current?.scrollTo({ top: 0 }); }, [index]);

  // El aviso global del sitio queda detrás del diálogo (capa superior), así que la ficha muestra el suyo.
  const reserve = () => { add(product); setNote({ id: product.id, name: product.name, again: reserved }); };
  useEffect(() => { if (!note) return; const timer = setTimeout(() => setNote(null), 3200); return () => clearTimeout(timer); }, [note]);
  const toCart = () => { onClose(); openCart(); };

  useEffect(() => {
    const onKey = event => { if (event.key === "ArrowRight") go(index + 1); if (event.key === "ArrowLeft") go(index - 1); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  useGSAP(() => {
    gsap.set(".pvSlide", { autoAlpha: (i) => i === index ? 1 : 0 });
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .fromTo(".pvVeil", { opacity: 0 }, { opacity: 1, duration: 0.6 }, 0)
        .fromTo(".pvFrame", { y: 60, scale: 0.94, autoAlpha: 0 }, { y: 0, scale: 1, autoAlpha: 1, duration: 0.9 }, 0.05)
        .fromTo(".pvDetails > *", { y: 22, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.05 }, 0.2)
        .fromTo(".pvClose, .pvThumbs", { autoAlpha: 0, scale: 0.8 }, { autoAlpha: 1, scale: 1, duration: 0.5, stagger: 0.05 }, 0.4);
    });
  }, { scope: root });

  useGSAP(() => {
    if (previous.current === null) { previous.current = index; return; }
    const direction = index >= previous.current ? 1 : -1;
    const slides = gsap.utils.toArray(".pvSlide");
    const last = slides[previous.current];
    previous.current = index;
    gsap.matchMedia().add(MOTION_OK, () => {
      if (last && last !== slides[index]) gsap.to(last, { autoAlpha: 0, scale: 1.04, yPercent: -4 * direction, duration: 0.5, ease: "power2.inOut" });
      gsap.fromTo(slides[index], { autoAlpha: 0, scale: 1.08, yPercent: 8 * direction }, { autoAlpha: 1, scale: 1, yPercent: 0, duration: 0.8, ease: "power3.out", overwrite: "auto" });
      gsap.fromTo(".pvDetails > *", { autoAlpha: 0, y: 14 * direction }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.04, ease: "power3.out", overwrite: "auto" });
    });
    gsap.matchMedia().add("(prefers-reduced-motion: reduce)", () => { gsap.set(slides, { autoAlpha: 0 }); gsap.set(slides[index], { autoAlpha: 1 }); });
  }, { scope: root, dependencies: [index] });

  return <Dialog className="pvDialog" labelId="pv-title" onClose={onClose}>
    <div className="pv" ref={root} style={{ "--tone": product.tone }}>
      <div className="pvVeil" aria-hidden="true"/>
      <button className="pvClose" onClick={onClose} aria-label={t.common.close}><Icon name="close" size={20}/></button>
      <div className="pvScroll" ref={scroller}>
      <div className="pvStage">
      <div className="pvBody">
        <div className="pvFrame">{products.map(item => <div key={item.id} className="pvSlide" style={{ "--tone": item.tone }}><ProductCover product={item} size="lg"/></div>)}</div>
        <div className="pvDetails" key={product.id}>
          <p className="dropKicker">{category.plural} · {product.gameLabel}</p>
          <h2 className="showcaseName" id="pv-title">{product.name}</h2>
          <p className="showcaseDesc">{text.description}</p>
          <dl className="pvFacts"><div><dt>{t.view.version}</dt><dd>{product.version}</dd></div><div><dt>{t.view.compatible}</dt><dd>{product.compat.join(" · ")}</dd></div><div><dt>{t.view.delivery}</dt><dd>{t.view.instant}</dd></div></dl>
          <button className={`button darkButton showcaseAdd pvAdd ${reserved ? "isReserved" : ""}`} onClick={reserve} aria-live="polite">{reserved ? <>{t.grid.reserved} <Icon name="check" size={18}/></> : <>{t.grid.reserve} · {money(product.price)} <Icon name="bag" size={18}/></>}</button>
        </div>
      </div>
      <div className="pvThumbs" role="tablist" aria-label={t.showcase.all}>{products.map((item, i) => <button key={item.id} role="tab" aria-selected={i === index} className={`showcaseTab ${i === index ? "isOn" : ""}`} style={{ "--tone": item.tone }} onClick={() => setIndex(i)} aria-label={item.name}><ProductCover product={item} size="sm"/></button>)}</div>
      </div>
      <section className="pvMore" aria-label={t.view.more}>
        <div className="pvTabs" role="tablist" aria-label={t.view.more}>{["description", "install", "changes"].map(id => <button key={id} type="button" role="tab" id={`pv-tab-${id}`} aria-selected={tab === id} aria-controls="pv-panel" className={tab === id ? "isOn" : ""} onClick={() => setTab(id)}>{t.view.tabs[id]}</button>)}</div>
        <div className="pvPanel" id="pv-panel" role="tabpanel" aria-labelledby={`pv-tab-${tab}`}>
          {tab === "description" && <><p>{text.description}</p><ul className="pvList">{text.features.map(item => <li key={item}>{item}</li>)}</ul></>}
          {tab === "install" && <><ol className="pvSteps">{t.view.steps(product.resource).map(step => <li key={step}>{step}</li>)}</ol><p className="pvDeps">{t.view.dependencies}: <span>{product.dependencies.join(", ")}</span></p></>}
          {tab === "changes" && <p className="pvChange"><strong>v{product.version}</strong><span>{formatDate(product.updated)}</span><em>{t.view.current}</em></p>}
        </div>
        <aside className="pvStudio">
          <div><h3>{t.view.studioTitle}</h3><p>{t.view.studioText}</p></div>
          <StudioLink className="button primaryButton" href="/studio">{t.view.studioCta} <Icon name="arrow" size={18}/></StudioLink>
        </aside>
      </section>
      </div>
      {note && <div key={note.id + (note.again ? "b" : "a")} className="pvNote" role="status"><Icon name="check" size={16}/><span>{note.again ? t.view.already(note.name) : t.view.reserved(note.name)}</span><button type="button" onClick={toCart}>{t.view.seeCart}</button></div>}
    </div>
  </Dialog>;
}

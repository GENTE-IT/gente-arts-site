"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP, MOTION_OK } from "../motion/gsap";
import Dialog from "../Dialog";
import Media from "../Media";
import Icon from "../Icon";
import { money, useShop } from "../ShopProvider";
import { categoryOf } from "../../data/products";
import { GAME } from "../../data/drop";

/*
 * Vista de producto a pantalla completa, sin salir de la tienda: fondo teñido con el color
 * del recurso, imagen grande, flechas, miniaturas y reserva. Las flechas del teclado cambian de recurso.
 */
export default function ProductView({ products, id, onClose }) {
  const root = useRef(null);
  const previous = useRef(null);
  const [index, setIndex] = useState(Math.max(0, products.findIndex(product => product.id === id)));
  const { add, cart, openCart } = useShop();
  const [note, setNote] = useState(null);
  const n = products.length;
  const product = products[index];
  const category = categoryOf(product);
  const reserved = cart.includes(product.id);
  const go = next => setIndex((next + n) % n);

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
        .fromTo(".pvClose, .pvNav button, .pvThumbs", { autoAlpha: 0, scale: 0.8 }, { autoAlpha: 1, scale: 1, duration: 0.5, stagger: 0.05 }, 0.4);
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
      <button className="pvClose" onClick={onClose} aria-label="Cerrar"><Icon name="close" size={20}/></button>
      <div className="pvNav"><button className="iconButton" onClick={() => go(index - 1)} aria-label="Recurso anterior"><Icon name="back" size={18}/></button><button className="iconButton" onClick={() => go(index + 1)} aria-label="Siguiente recurso"><Icon name="arrow" size={18}/></button></div>
      <div className="pvBody">
        <div className="pvFrame">{products.map(item => <div key={item.id} className="pvSlide" style={{ "--tone": item.tone }}><Media src={item.image} alt={item.name} sizes="(max-width: 900px) 100vw, 46vw" position={item.position} eager/></div>)}</div>
        <div className="pvDetails" key={product.id}>
          <p className="dropKicker"><strong>{String(index + 1).padStart(2, "0")}</strong> / {String(n).padStart(2, "0")} · {category.plural} · {GAME.label}</p>
          <h2 className="showcaseName" id="pv-title">{product.name.split(" ").map(word => <span key={word}>{word}</span>)}</h2>
          <p className="showcasePrice"><strong>{money(product.price)}</strong><span>★ {product.rating} · {product.reviews} reseñas</span></p>
          <p className="showcaseDesc">{product.description}</p>
          <p className="dropLabel">Incluye</p>
          <ul className="chips chipsStatic" aria-label="Qué incluye">{product.features.filter(item => !/ESX|QBCore|FiveM/i.test(item)).slice(0, 3).map(item => <li key={item} className="chip">{item}</li>)}</ul>
          <p className="dropLabel">Versión · <span>{product.version}</span> · Entrega · <span>al lanzamiento de {GAME.label}</span></p>
          <button className={`button darkButton showcaseAdd pvAdd ${reserved ? "isReserved" : ""}`} onClick={reserve} aria-live="polite">{reserved ? <>Reservado <Icon name="check" size={18}/></> : <>Reservar · {money(product.price)} <Icon name="bag" size={18}/></>}</button>
        </div>
      </div>
      {note && <div key={note.id + (note.again ? "b" : "a")} className="pvNote" role="status"><Icon name="check" size={16}/><span>{note.again ? `${note.name} ya estaba en tu cesta.` : `${note.name} reservado.`}</span><button type="button" onClick={toCart}>Ver cesta</button></div>}
      <div className="pvThumbs" role="tablist" aria-label="Todos los recursos">{products.map((item, i) => <button key={item.id} role="tab" aria-selected={i === index} className={`showcaseTab ${i === index ? "isOn" : ""}`} style={{ "--tone": item.tone }} onClick={() => setIndex(i)} aria-label={item.name}><Media src={item.image} alt="" sizes="72px" position={item.position}/></button>)}</div>
    </div>
  </Dialog>;
}

"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "../motion/gsap";
import Media from "../Media";
import Icon from "../Icon";
import Title from "./Title";
import { useShop } from "../ShopProvider";
import { GAME } from "../../data/drop";
import { useStore } from "./StoreProvider";

// Abanico: las tarjetas salen de un mazo apilado y se abren una a una. GSAP manda en las transformaciones.
export default function CardFan({ products }) {
  const root = useRef(null);
  const { add } = useShop();
  const { openProduct } = useStore();
  const n = products.length;
  const angle = index => (index - (n - 1) / 2) * 7;
  const lift = index => Math.abs(index - (n - 1) / 2) * 22;

  useGSAP(() => {
    const cards = gsap.utils.toArray(".fanCard");
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.set(cards, { rotation: 0, y: 140, scale: 0.9, autoAlpha: 0, transformOrigin: "50% 130%" });
      gsap.timeline({ scrollTrigger: { trigger: ".fan", start: "top 80%", once: true } })
        .to(cards, { autoAlpha: 1, y: 0, scale: 1, duration: 0.9, ease: "power3.out", stagger: { each: 0.06, from: "center" } }, 0)
        .to(cards, { rotation: (i) => angle(i), y: (i) => lift(i), duration: 1.1, ease: "back.out(1.4)", stagger: { each: 0.05, from: "center" } }, 0.35)
        .from(".fanPill", { scale: 0.5, autoAlpha: 0, duration: 0.7, ease: "back.out(1.8)", stagger: 0.15 }, 0.9);
      // Un vaivén muy leve para que el abanico no se quede congelado.
      gsap.to(".fan", { rotation: 1.2, duration: 5, ease: "sine.inOut", yoyo: true, repeat: -1, transformOrigin: "50% 160%" });
    });
    mm.add("(prefers-reduced-motion: reduce)", () => { gsap.set(cards, { rotation: (i) => angle(i), y: (i) => lift(i) }); });
  }, { scope: root, dependencies: [n] });

  return <section className="dropFan" id="hecho" ref={root}>
    <Title small="Hecho para">Días en {GAME.place}</Title>
    <div className="fan">
      <span className="fanPill fanPillLeft">Preparado para {GAME.label}</span><span className="fanPill fanPillRight">Reserva abierta</span>
      {products.map(product => <article key={product.id} className="fanCard" style={{ "--tone": product.tone }}>
        <div className="fanInner" data-cursor="Ver" onClick={() => openProduct(product.id)}>
          <Media src={product.image} alt="" sizes="(max-width: 700px) 45vw, 240px" position={product.position}/>
          <button className="srOnly" onClick={event => { event.stopPropagation(); openProduct(product.id); }}>Ver {product.name}</button>
          <button className="fanBuy" onClick={event => { event.stopPropagation(); add(product); }}>Reservar<span className="srOnly"> {product.name}</span></button>
        </div>
      </article>)}
    </div>
    <p className="dropFanCopy">Sin temporadas. Recursos nuevos cuando están listos,<br/>preparados para el lanzamiento de {GAME.label} y con soporte directo del estudio.</p>
    <a className="button darkButton" href="#drop">Explorar el drop <Icon name="down"/></a>
  </section>;
}

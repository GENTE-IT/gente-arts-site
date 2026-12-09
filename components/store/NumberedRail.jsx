"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "../motion/gsap";
import Media from "../Media";
import Icon from "../Icon";
import Title from "./Title";
import { money } from "../ShopProvider";
import { GAME } from "../../data/drop";
import { useStore } from "./StoreProvider";

// Carrusel horizontal fijado: recursos numerados 01–07; los números van más lentos que las tarjetas y el conjunto se inclina con la velocidad.
export default function NumberedRail({ products }) {
  const root = useRef(null);
  const { openProduct } = useStore();
  useGSAP(() => {
    gsap.matchMedia().add(`${MOTION_OK} and (min-width: 900px)`, () => {
      const track = root.current.querySelector(".railTrack");
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
      const skew = gsap.quickTo(".railCard", "skewX", { duration: 0.5, ease: "power3.out" });
      gsap.to(track, { x: () => -distance(), ease: "none", scrollTrigger: {
        trigger: root.current, start: "top top", end: () => `+=${distance()}`, pin: ".railStage", scrub: 0.8, anticipatePin: 1, invalidateOnRefresh: true,
        onUpdate: self => skew(gsap.utils.clamp(-8, 8, -self.getVelocity() / 400)),
      } });
      gsap.to(".railNum", { xPercent: 18, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${distance()}`, scrub: true, invalidateOnRefresh: true } });
      gsap.from(".railHead > *", { y: 24, autoAlpha: 0, duration: 0.9, stagger: 0.1, scrollTrigger: { trigger: root.current, start: "top 70%", once: true } });
    });
  }, { scope: root });

  return <section className="numRail" id="drop" ref={root}>
    <div className="railStage">
      <header className="railHead"><p className="dropKicker">Drop 01 · {GAME.label} · Reserva abierta</p><Title small="Siete recursos.">Listos para Leonida</Title><p>Cada uno preparado para el lanzamiento y con soporte del estudio. Desliza y toca uno para verlo de cerca.</p></header>
      <div className="railTrack">
        {products.map((product, index) => <button key={product.id} type="button" onClick={() => openProduct(product.id)} data-cursor="Ver" className="railCard" style={{ "--tone": product.tone, "--tilt": `${(index % 2 ? 1 : -1) * 3}deg` }}>
          <span className="railNum" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          <span className="railVisual"><Media src={product.image} alt="" sizes="360px" position={product.position}/></span>
          <span className="railInfo"><strong>{product.name}</strong><em>{money(product.price)}</em><small>{GAME.label} · ★ {product.rating}</small></span>
        </button>)}
        <a className="railMore" href="#tienda">Ver toda la tienda <Icon name="arrow"/></a>
      </div>
    </div>
  </section>;
}

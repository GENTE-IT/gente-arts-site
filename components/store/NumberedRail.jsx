"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "../motion/gsap";
import Media from "../Media";
import Icon from "../Icon";
import StudioLink from "../StudioLink";
import Title from "./Title";
import { money } from "../ShopProvider";

// Carrusel horizontal fijado: los recursos numerados 01–07, inclinados alternativamente.
export default function NumberedRail({ products }) {
  const root = useRef(null);
  useGSAP(() => {
    gsap.matchMedia().add(`${MOTION_OK} and (min-width: 900px)`, () => {
      const track = root.current.querySelector(".railTrack");
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
      gsap.to(track, { x: () => -distance(), ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${distance()}`, pin: ".railStage", scrub: 0.6, invalidateOnRefresh: true } });
    });
  }, { scope: root });

  return <section className="numRail" id="drop" ref={root}>
    <div className="railStage">
      <header className="railHead"><p className="dropKicker">Drop 01 · Ya disponible</p><Title small="Siete recursos.">Listos para instalar</Title><p>Cada uno probado en su framework antes de salir. Desliza y toca uno para verlo de cerca.</p></header>
      <div className="railTrack">
        {products.map((product, index) => <StudioLink key={product.id} href={`/gta-v?p=${product.id}`} className="railCard" style={{ "--tone": product.tone, "--tilt": `${(index % 2 ? 1 : -1) * 3}deg` }}>
          <span className="railNum" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          <span className="railVisual"><Media src={product.image} alt="" sizes="360px" position="50% 40%"/></span>
          <span className="railInfo"><strong>{product.name}</strong><em>{money(product.price)}</em><small>{product.frameworks.join(" / ")} · ★ {product.rating}</small></span>
        </StudioLink>)}
        <a className="railMore" href="#tienda">Ver toda la tienda <Icon name="arrow"/></a>
      </div>
    </div>
  </section>;
}

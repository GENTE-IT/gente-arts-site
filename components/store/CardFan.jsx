"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "../motion/gsap";
import Media from "../Media";
import Icon from "../Icon";
import Title from "./Title";
import { useShop } from "../ShopProvider";

// Abanico de recursos sobre el color de su categoría, con el botón de compra flotando.
export default function CardFan({ products }) {
  const root = useRef(null);
  const { add } = useShop();
  const n = products.length;
  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.from(".fanCard", { y: 160, autoAlpha: 0, duration: 1.2, ease: "power4.out", stagger: { each: 0.08, from: "center" }, scrollTrigger: { trigger: ".fan", start: "top 78%", once: true } });
      gsap.from(".fanPill", { scale: 0.6, autoAlpha: 0, duration: 0.8, ease: "back.out(1.6)", stagger: 0.15, scrollTrigger: { trigger: ".fan", start: "top 70%", once: true } });
    });
  }, { scope: root });

  return <section className="dropFan" id="hecho" ref={root}>
    <Title small="Hecho para">Días de rol</Title>
    <div className="fan">
      <span className="fanPill fanPillLeft">Probado en ESX y QBCore</span><span className="fanPill fanPillRight">Nuevos scripts</span>
      {products.map((product, index) => {
        const offset = index - (n - 1) / 2;
        return <article key={product.id} className="fanCard" style={{ "--tone": product.tone, "--rot": `${offset * 7}deg`, "--lift": `${Math.abs(offset) * 22}px` }}>
          <Media src={product.image} alt={product.name} sizes="(max-width: 700px) 45vw, 240px" position="50% 45%"/>
          <button className="fanBuy" onClick={() => add(product)}>Comprar<span className="srOnly"> {product.name}</span></button>
        </article>;
      })}
    </div>
    <p className="dropFanCopy">Sin temporadas. Recursos nuevos cuando están listos,<br/>probados en su framework y con soporte directo del estudio.</p>
    <a className="button darkButton" href="#drop">Explorar el drop <Icon name="down"/></a>
  </section>;
}

"use client";

import Media from "../Media";
import Icon from "../Icon";
import StudioLink from "../StudioLink";
import Title from "./Title";
import { money } from "../ShopProvider";
import { categoryOf } from "../../data/products";

// Un día en un servidor: una escena por recurso, con la hora en grande y un punto para comprar lo que trabaja en ella.
export default function Lookbook({ scenes }) {
  return <section className="lookbook" id="lookbook">
    <header className="lookHead"><Title small="Un día," data-reveal>En seis escenas</Title><p data-reveal>Un servidor cualquiera, un día cualquiera, con todo el drop en marcha. Toca el punto para ver qué recurso está trabajando en cada escena.</p></header>
    {scenes.map((scene, index) => <article key={scene.time} className={`look ${index % 2 ? "lookRight" : ""}`}>
      <span className="lookTime" aria-hidden="true" data-parallax="0.18">{scene.time}</span>
      <figure className="lookFigure" data-reveal="clip">
        <Media src={scene.product.image} alt={`${scene.title}: ${scene.product.name}`} sizes="(max-width: 900px) 100vw, 62vw"/>
        <details className="lookSpot" style={{ "--x": scene.x, "--y": scene.y }}>
          <summary aria-label={`Ver ${scene.product.name}`}><i/></summary>
          <div className="lookPop"><strong>{scene.product.name}</strong><span>{categoryOf(scene.product).label} · {money(scene.product.price)}</span><StudioLink href={`/gta-v?p=${scene.product.id}`}>Ver <Icon name="arrow" size={14}/></StudioLink></div>
        </details>
      </figure>
      <p className="lookCaption" data-reveal="fade"><span className="lookClock">{scene.time}</span><strong>{scene.title}</strong><span>{scene.product.name}</span></p>
    </article>)}
  </section>;
}

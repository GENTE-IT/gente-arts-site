"use client";

import Media from "../Media";
import Icon from "../Icon";
import Title from "./Title";
import { money } from "../ShopProvider";
import { categoryOf } from "../../data/products";
import { GAME } from "../../data/drop";
import { useStore } from "./StoreProvider";

// Un día en Leonida: una escena por imagen, la hora en contorno y un punto para reservar el recurso de cada escena.
export default function Lookbook({ scenes }) {
  const { openProduct } = useStore();
  const count = ["una", "dos", "tres", "cuatro", "cinco", "seis", "siete"][scenes.length - 1] || scenes.length;
  return <section className="lookbook" id="lookbook">
    <header className="lookHead"><Title small="Un día en Leonida," data-reveal>En {count} escenas</Title><p data-reveal>Un servidor cualquiera, un día cualquiera en {GAME.city}, con todo el drop en marcha. Toca el punto para ver qué recurso trabaja en cada escena.</p></header>
    {scenes.map((scene, index) => <article key={scene.time} className={`look ${index % 2 ? "lookRight" : ""}`}>
      <span className="lookTime" aria-hidden="true" data-parallax="0.18">{scene.time}</span>
      <figure className="lookFigure" data-reveal="clip">
        <Media src={scene.image} alt={`${scene.title}: ${scene.product.name}`} sizes="(max-width: 900px) 100vw, 62vw" scale/>
        <details className="lookSpot" style={{ "--x": scene.x, "--y": scene.y }}>
          <summary aria-label={`Ver ${scene.product.name}`}><i/></summary>
          <div className="lookPop"><strong>{scene.product.name}</strong><span>{categoryOf(scene.product).label} · {money(scene.product.price)}</span><button type="button" onClick={() => openProduct(scene.product.id)}>Ver <Icon name="arrow" size={14}/></button></div>
        </details>
      </figure>
      <p className="lookCaption" data-reveal><span className="lookClock">{scene.time}</span><strong>{scene.title}</strong><span>{scene.product.name}</span></p>
    </article>)}
  </section>;
}

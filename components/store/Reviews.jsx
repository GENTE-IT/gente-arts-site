"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "../Icon";
import { useI18n } from "../I18nProvider";

// Reseñas de servidores (DE EJEMPLO, lo dicen en pantalla: sustituir por reseñas reales antes de abrir la tienda).
// Carrusel de tarjetas verticales: enseña siempre tarjetas enteras (3, 2 o 1 según el ancho) y avanza de página en página.
export default function Reviews({ reviews, rating, count }) {
  const { t } = useI18n();
  const r = t.reviews;
  const track = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const [progress, setProgress] = useState(0);
  const update = () => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setEdges({ start: el.scrollLeft < 4, end: el.scrollLeft > max - 4 });
    setProgress(max > 0 ? el.scrollLeft / max : 1);
  };
  useEffect(() => { update(); window.addEventListener("resize", update); return () => window.removeEventListener("resize", update); }, []);
  const move = dir => {
    const el = track.current;
    if (!el) return;
    // Una página entera: el ancho visible más el hueco que la separa de la siguiente tarjeta.
    el.scrollBy({ left: dir * (el.clientWidth + parseFloat(getComputedStyle(el).columnGap || 0)), behavior: "smooth" });
  };
  return <section className="dropReviews" id="resenas" aria-roledescription="carousel" aria-label={r.title}>
    <header className="reviewsHead" data-reveal>
      <svg className="reviewsQuote" viewBox="0 0 64 48" aria-hidden="true"><path d="M0 48V28C0 12 8 3 24 0l3 7C18 10 14 15 13 22h12v26H0Zm37 0V28c0-16 8-25 24-28l3 7c-9 3-13 8-14 15h12v26H37Z"/></svg>
      <h2 className="reviewsTitle">{r.title}</h2>
      <p className="reviewsScore">★ {rating} {r.count(count)} · {r.sample}</p>
      <div className="reviewsNav">
        <button type="button" onClick={() => move(-1)} disabled={edges.start} aria-label={r.previous}><Icon name="back" size={20}/></button>
        <span className="reviewsProgress" aria-hidden="true"><span style={{ transform: `scaleX(${Math.max(progress, .12)})` }}/></span>
        <button type="button" onClick={() => move(1)} disabled={edges.end} aria-label={r.next}><Icon name="arrow" size={20}/></button>
      </div>
    </header>
    <ul className="reviewTrack" ref={track} onScroll={update}>
      {reviews.map((review, index) => <li key={review.author} className="review" style={{ "--tone": review.product.tone }} aria-roledescription="slide" aria-label={`${index + 1} / ${reviews.length}`}>
        <span className="reviewStars" role="img" aria-label={r.stars}>{[0, 1, 2, 3, 4].map(i => <i key={i} style={{ "--i": i }} aria-hidden="true">★</i>)}</span>
        <blockquote><p>“{r.quotes[review.id]}”</p></blockquote>
        <p className="reviewWho"><span className="reviewAvatar" aria-hidden="true">{review.author[0]}</span><span><strong>{review.author}</strong><small>{review.server} · {r.uses(review.product.name)}</small></span></p>
      </li>)}
    </ul>
  </section>;
}

import Media from "../Media";
import Title from "./Title";

// Reseñas de servidores que ya usan los recursos en GTA V (datos de muestra): la confianza que viaja a Leonida.
export default function Reviews({ reviews, rating, count }) {
  return <section className="dropReviews" id="resenas">
    <header className="reviewsHead"><p className="dropKicker" data-reveal="fade">★ {rating} en {count} reseñas de servidores GTA V · muestra</p><Title small="Instalados en GTA V," data-reveal>Listos para Leonida</Title></header>
    <div className="reviewList" data-reveal-group>
      {reviews.map(review => <blockquote key={review.author} className="review" style={{ "--tone": review.product.tone }}>
        <span className="reviewVisual"><Media src={review.product.image} alt="" sizes="200px" position={review.product.position}/></span>
        <div className="reviewBody"><span className="reviewStars" aria-label="Cinco estrellas">{[0, 1, 2, 3, 4].map(i => <i key={i} style={{ "--i": i }}>★</i>)}</span><p>“{review.quote}”</p><footer><strong>{review.author}</strong> · {review.server} · usa {review.product.name}</footer></div>
      </blockquote>)}
    </div>
  </section>;
}

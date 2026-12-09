import Media from "../Media";
import Title from "./Title";

// Reseñas de servidores que usan los recursos (datos de muestra).
export default function Reviews({ reviews, rating, count }) {
  return <section className="dropReviews" id="resenas">
    <header className="reviewsHead"><p className="dropKicker">★ {rating} en {count} reseñas · muestra</p><Title small="Instalados," data-reveal>Usados y renovados</Title></header>
    <div className="reviewList" data-reveal-group>
      {reviews.map(review => <blockquote key={review.author} className="review" style={{ "--tone": review.product.tone }}>
        <span className="reviewVisual"><Media src={review.product.image} alt="" sizes="200px" position="50% 40%"/></span>
        <div className="reviewBody"><span className="reviewStars" aria-label="Cinco estrellas">★★★★★</span><p>“{review.quote}”</p><footer><strong>{review.author}</strong> · {review.server} · compró {review.product.name}</footer></div>
      </blockquote>)}
    </div>
  </section>;
}

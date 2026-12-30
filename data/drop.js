// Datos de la portada: el catálogo real (cada producto con su juego; de momento, GTA V) más valoraciones
// y color por categoría. GTA VI solo se presenta (abanico y su página) con sus imágenes oficiales.
// Valoraciones, reseñas y escenas son datos de muestra, como los precios y los likes.
import { products, categoryOf } from "./products";

export const GAME = { id: "gta-vi", label: "GTA VI", place: "Leonida", city: "Vice City" };

// Imágenes oficiales de GTA VI disponibles en public/assets.
export const VI = {
  hero: "/assets/gta-vi-hero.jpg",
  palms: "/assets/gta-vi-palms.jpg",
  leonida: "/assets/gta-vi-leonida.jpg",
  portrait: "/assets/gta-vi-portrait.jpg",
  sunset: "/assets/vice-city-sunset.jpg",
};

const extras = {
  "skyline-villa": { rating: 4.9, reviews: 64, image: VI.sunset, position: "50% 45%" },
  "velocity-mechanic": { rating: 4.8, reviews: 187, image: VI.hero, position: "60% 35%" },
  "orbit-inventory": { rating: 4.6, reviews: 41, image: VI.portrait, position: "50% 30%" },
  "pulse-dispatch": { rating: 4.7, reviews: 96, image: VI.leonida, position: "50% 55%" },
  "vespucci-social": { rating: 4.7, reviews: 28, image: VI.palms, position: "50% 50%" },
  "core-garage": { rating: 4.5, reviews: 58, image: VI.hero, position: "30% 40%" },
  "urban-wear": { rating: 4.8, reviews: 112, image: VI.portrait, position: "50% 20%" },
};

export const drop = products.map(product => ({ ...product, rating: extras[product.id]?.rating, reviews: extras[product.id]?.reviews, tone: categoryOf(product).hex }));
export const dropRating = (drop.reduce((sum, product) => sum + product.rating * product.reviews, 0) / drop.reduce((sum, product) => sum + product.reviews, 0)).toFixed(1);
export const dropReviews = drop.reduce((sum, product) => sum + product.reviews, 0);
export const byId = id => drop.find(product => product.id === id);

// «Pruébalo»: un drop, tres categorías. El scroll pasa de una a otra.
// Explora por categoría: un producto por categoría, con su foto de ambiente.
export const switchSteps = ["velocity-mechanic", "skyline-villa", "urban-wear"].map(id => ({ ...byId(id), image: extras[id].image, position: extras[id].position }));

// Lookbook: un día en Leonida, una escena por imagen. x/y sitúan el punto de reserva.
export const scenes = [
  { time: "09:00", title: "Amanece entre palmeras", id: "vespucci-social", image: VI.palms, x: "58%", y: "46%" },
  { time: "11:30", title: "Puerto de Vice City", id: "orbit-inventory", image: VI.portrait, x: "48%", y: "40%" },
  { time: "14:00", title: "Gasolinera en Leonida", id: "pulse-dispatch", image: VI.leonida, x: "44%", y: "58%" },
  { time: "16:30", title: "Jason y Lucía", id: "velocity-mechanic", image: VI.hero, x: "62%", y: "44%" },
  { time: "20:15", title: "Última luz sobre Vice City", id: "skyline-villa", image: VI.sunset, x: "36%", y: "52%" },
].map(scene => ({ ...scene, product: byId(scene.id) }));

// Reseñas de servidores (DE EJEMPLO: sustituir por reseñas reales antes de abrir la tienda). El texto de cada una está en los diccionarios (reviews.quotes).
export const reviews = [
  { quote: "El taller se instaló en dos minutos y lleva tres meses sin un solo error en consola. Los jugadores lo usan a diario.", author: "Marcos R.", server: "Valencia RP", id: "velocity-mechanic" },
  { quote: "Por fin un inventario que no come frames. Lo pusimos un viernes y el sábado nadie se acordaba del anterior.", author: "Laura G.", server: "Costa Norte", id: "orbit-inventory" },
  { quote: "La villa es el sitio donde pasan las cosas en nuestro servidor. Las colisiones están perfectas: nadie atraviesa paredes.", author: "Iván T.", server: "Los Santos Life", id: "skyline-villa" },
  { quote: "El dispatch llegó documentado hasta el último evento. Lo adaptamos a nuestra policía en una tarde.", author: "Sara M.", server: "Blaine County", id: "pulse-dispatch" },
  { author: "Diego P.", server: "Ocean Side RP", id: "urban-wear" },
  { author: "Nerea L.", server: "Vinewood Nights", id: "vespucci-social" },
  { author: "Álex C.", server: "Sandy Shores", id: "core-garage" },
].map(review => ({ ...review, product: byId(review.id) }));

// Siguiente tanda: el viernes que viene a las 18:00, hora local.
export function nextDrop(from = new Date()) {
  const date = new Date(from);
  date.setHours(18, 0, 0, 0);
  let add = (5 - date.getDay() + 7) % 7;
  if (add === 0 && date <= from) add = 7;
  date.setDate(date.getDate() + add);
  return date;
}

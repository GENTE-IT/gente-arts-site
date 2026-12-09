// Datos de la tienda de una página (/tienda). Las valoraciones, servidores y
// reseñas son datos de muestra, como los precios y los likes del catálogo.
import { products, categoryOf } from "./products";

export function frameworksOf(product) {
  const list = product.compat.filter(item => item !== "FiveM");
  return list.length ? list : ["Standalone"];
}

const extras = {
  "skyline-villa": { rating: 4.9, reviews: 64 },
  "velocity-mechanic": { rating: 4.8, reviews: 187 },
  "orbit-inventory": { rating: 4.6, reviews: 41 },
  "pulse-dispatch": { rating: 4.7, reviews: 96 },
  "vespucci-social": { rating: 4.7, reviews: 28 },
  "core-garage": { rating: 4.5, reviews: 58 },
  "urban-wear": { rating: 4.8, reviews: 112 },
};

export const drop = products.map(product => ({ ...product, ...extras[product.id], frameworks: frameworksOf(product), tone: categoryOf(product).hex }));
export const dropRating = (drop.reduce((sum, product) => sum + product.rating * product.reviews, 0) / drop.reduce((sum, product) => sum + product.reviews, 0)).toFixed(1);
export const dropReviews = drop.reduce((sum, product) => sum + product.reviews, 0);

// Lookbook: un día en un servidor, una escena por recurso. x/y sitúan el punto de compra sobre la imagen.
export const scenes = [
  { time: "09:00", title: "Abre el taller", id: "velocity-mechanic", x: "62%", y: "48%" },
  { time: "11:30", title: "Inventario al día", id: "orbit-inventory", x: "40%", y: "55%" },
  { time: "14:00", title: "Aviso en el canal", id: "pulse-dispatch", x: "55%", y: "42%" },
  { time: "16:30", title: "Tarde en Vespucci", id: "vespucci-social", x: "48%", y: "60%" },
  { time: "18:00", title: "Cambio de ropa", id: "urban-wear", x: "50%", y: "45%" },
  { time: "20:15", title: "Última luz en la villa", id: "skyline-villa", x: "36%", y: "52%" },
].map(scene => ({ ...scene, product: drop.find(product => product.id === scene.id) }));

export const reviews = [
  { quote: "El taller se instaló en dos minutos y lleva tres meses sin un solo error en consola. Los jugadores lo usan a diario.", author: "Marcos R.", server: "Valencia RP", id: "velocity-mechanic" },
  { quote: "Por fin un inventario que no come frames. Lo pusimos un viernes y el sábado nadie se acordaba del anterior.", author: "Laura G.", server: "Costa Norte", id: "orbit-inventory" },
  { quote: "La villa es el sitio donde pasan las cosas en nuestro servidor. Las colisiones están perfectas: nadie atraviesa paredes.", author: "Iván T.", server: "Los Santos Life", id: "skyline-villa" },
  { quote: "El dispatch llegó documentado hasta el último evento. Lo adaptamos a nuestra policía en una tarde.", author: "Sara M.", server: "Blaine County", id: "pulse-dispatch" },
].map(review => ({ ...review, product: drop.find(product => product.id === review.id) }));

export const marqueeItems = ["Al día con los frameworks", "Documentado", "Soporte directo", "Sin temporadas"];

// Próximo drop: el viernes que viene a las 18:00, hora local.
export function nextDrop(from = new Date()) {
  const date = new Date(from);
  date.setHours(18, 0, 0, 0);
  let add = (5 - date.getDay() + 7) % 7;
  if (add === 0 && date <= from) add = 7;
  date.setDate(date.getDate() + add);
  return date;
}

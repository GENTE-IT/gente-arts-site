import "../drop.css";
import StoreProvider from "../../components/store/StoreProvider";
import LetterHero from "../../components/store/LetterHero";
import DropGrid from "../../components/store/DropGrid";
import Showcase from "../../components/store/Showcase";
import Countdown from "../../components/store/Countdown";
import GiantMark from "../../components/store/GiantMark";
import Reviews from "../../components/store/Reviews";
import ScrollMotion from "../../components/motion/ScrollMotion";
import { drop, reviews, dropRating, dropReviews } from "../../data/drop";
import { email } from "../../data/site";
import { alternates } from "../../lib/i18n";
import { getDictionary } from "../../dictionaries";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return { description: getDictionary(lang).meta.home, alternates: alternates("/", lang) };
}

/*
 * Portada: la tienda de una sola página, orientada a GTA VI. Cada recurso aparece
 * una vez en la rejilla y se detalla en la ficha: portada, destacados, ficha, reseñas (de ejemplo),
 * cuenta atrás y cierre. El lookbook vuelve cuando haya capturas propias.
 */
export default function Home() {
  return <main id="contenido" className="drop">
    <StoreProvider products={drop}>
    <LetterHero/>
    <DropGrid products={drop}/>
    <Showcase products={drop}/>
    <Reviews reviews={reviews} rating={dropRating} count={dropReviews}/>
    <Countdown email={email}/>
    <GiantMark/>
    <ScrollMotion/>
    </StoreProvider>
  </main>;
}

import "../drop.css";
import StoreProvider from "../../components/store/StoreProvider";
import LetterHero from "../../components/store/LetterHero";
import DropGrid from "../../components/store/DropGrid";
import CategorySwitch from "../../components/store/CategorySwitch";
import BoardingPass from "../../components/store/BoardingPass";
import GiantMark from "../../components/store/GiantMark";
import Reviews from "../../components/store/Reviews";
import CardFan from "../../components/store/CardFan";
import StudioTeaser from "../../components/store/StudioTeaser";
import ScrollMotion from "../../components/motion/ScrollMotion";
import { drop, reviews, dropRating, dropReviews, switchSteps } from "../../data/drop";
import { email } from "../../data/site";
import { alternates } from "../../lib/i18n";
import { getDictionary } from "../../dictionaries";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return { description: getDictionary(lang).meta.home, alternates: alternates("/", lang) };
}

/*
 * Portada en dos capítulos. GTA V: cabecera, destacados, un producto por categoría, reseñas y GENTE Studio.
 * GTA VI: el abanico de Leonida y el billete para apuntarse. Cierra el logotipo gigante.
 */
export default function Home() {
  return <main id="contenido" className="drop">
    <StoreProvider products={drop}>
    <LetterHero/>
    <DropGrid products={drop}/>
    <CategorySwitch steps={switchSteps}/>
    <Reviews reviews={reviews} rating={dropRating} count={dropReviews}/>
    <StudioTeaser/>
    <CardFan/>
    <BoardingPass email={email}/>
    <GiantMark/>
    <ScrollMotion/>
    </StoreProvider>
  </main>;
}

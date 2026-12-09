import "./tienda.css";
import StoreProvider from "../../components/store/StoreProvider";
import LetterHero from "../../components/store/LetterHero";
import CardFan from "../../components/store/CardFan";
import Showcase from "../../components/store/Showcase";
import CategorySwitch from "../../components/store/CategorySwitch";
import Lookbook from "../../components/store/Lookbook";
import NumberedRail from "../../components/store/NumberedRail";
import DropGrid from "../../components/store/DropGrid";
import Reviews from "../../components/store/Reviews";
import DropMarquee from "../../components/store/DropMarquee";
import Countdown from "../../components/store/Countdown";
import GiantMark from "../../components/store/GiantMark";
import ScrollMotion from "../../components/motion/ScrollMotion";
import { drop, scenes, reviews, marqueeItems, switchSteps, dropRating, dropReviews, VI } from "../../data/drop";
import { email } from "../../data/site";

export const metadata = { title: "El drop de GTA VI — Tienda", description: "Scripts, mapeados y ropa para tu servidor en Leonida, en tandas pequeñas. Reserva abierta." };

/*
 * Tienda de una sola página (vista previa), orientada a GTA VI. Misma estructura que
 * una tienda de drops: portada de letras, abanico, ficha fijada, cambio de categoría,
 * lookbook, carrusel numerado, rejilla, reseñas, marquesina y cuenta atrás.
 */
export default function Tienda() {
  return <main id="contenido" className="drop">
    <StoreProvider products={drop}>
    <LetterHero count={drop.length}/>
    <CardFan products={drop.slice(0, 6)}/>
    <Showcase products={drop}/>
    <CategorySwitch steps={switchSteps}/>
    <Lookbook scenes={scenes}/>
    <NumberedRail products={drop}/>
    <DropGrid products={drop}/>
    <Reviews reviews={reviews} rating={dropRating} count={dropReviews}/>
    <DropMarquee items={marqueeItems} images={Object.values(VI)}/>
    <Countdown email={email}/>
    <GiantMark/>
    <ScrollMotion/>
    </StoreProvider>
  </main>;
}

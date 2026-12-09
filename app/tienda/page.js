import "./tienda.css";
import ForceLight from "../../components/store/ForceLight";
import LetterHero from "../../components/store/LetterHero";
import CardFan from "../../components/store/CardFan";
import Showcase from "../../components/store/Showcase";
import FrameworkSwitch from "../../components/store/FrameworkSwitch";
import Lookbook from "../../components/store/Lookbook";
import NumberedRail from "../../components/store/NumberedRail";
import DropGrid from "../../components/store/DropGrid";
import Reviews from "../../components/store/Reviews";
import DropMarquee from "../../components/store/DropMarquee";
import Countdown from "../../components/store/Countdown";
import GiantMark from "../../components/store/GiantMark";
import ScrollMotion from "../../components/motion/ScrollMotion";
import { drop, scenes, reviews, marqueeItems, dropRating, dropReviews } from "../../data/drop";
import { email } from "../../data/site";

export const metadata = { title: "El drop — Tienda", description: "Scripts, mapeados y ropa para tu servidor, en tandas pequeñas. Probados en ESX y QBCore." };

/*
 * Tienda de una sola página (vista previa). Misma estructura que una tienda de
 * drops: portada de letras, abanico, ficha fijada, cambio de framework, lookbook,
 * carrusel numerado, rejilla, reseñas, marquesina y cuenta atrás.
 */
export default function Tienda() {
  return <main id="contenido" className="drop">
    <ForceLight/>
    <LetterHero count={drop.length}/>
    <CardFan products={drop.slice(0, 6)}/>
    <Showcase products={drop}/>
    <FrameworkSwitch product={drop.find(product => product.id === "velocity-mechanic")}/>
    <Lookbook scenes={scenes}/>
    <NumberedRail products={drop}/>
    <DropGrid products={drop}/>
    <Reviews reviews={reviews} rating={dropRating} count={dropReviews}/>
    <DropMarquee items={marqueeItems} images={drop.map(product => product.image)}/>
    <Countdown email={email}/>
    <GiantMark/>
    <ScrollMotion/>
  </main>;
}

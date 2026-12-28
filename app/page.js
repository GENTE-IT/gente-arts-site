import "./drop.css";
import StoreProvider from "../components/store/StoreProvider";
import LetterHero from "../components/store/LetterHero";
import LiveConfigurator from "../components/store/LiveConfigurator";
import DropGrid from "../components/store/DropGrid";
import Showcase from "../components/store/Showcase";
import Countdown from "../components/store/Countdown";
import GiantMark from "../components/store/GiantMark";
import ScrollMotion from "../components/motion/ScrollMotion";
import { drop } from "../data/drop";
import { email } from "../data/site";

export const metadata = { description: "Scripts, mapeados y ropa para tu servidor en Leonida. Reserva abierta.", alternates: { canonical: "/" } };

/*
 * Portada: la tienda de una sola página, orientada a GTA VI. Cada recurso aparece
 * una vez en la rejilla y se detalla en la ficha: portada, destacados, ficha, configurador en vivo,
 * cuenta atrás y cierre. El lookbook vuelve cuando haya capturas propias.
 */
export default function Home() {
  return <main id="contenido" className="drop">
    <StoreProvider products={drop}>
    <LetterHero count={drop.length}/>
    <DropGrid products={drop.filter(product => product.featured)}/>
    <Showcase products={drop}/>
    <LiveConfigurator/>
    <Countdown email={email}/>
    <GiantMark/>
    <ScrollMotion/>
    </StoreProvider>
  </main>;
}

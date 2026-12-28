import Halftone from "../../components/brand/Halftone";
import Logo from "../../components/brand/Logo";
import StudioLink from "../../components/StudioLink";
import Icon from "../../components/Icon";
import ScrollMotion from "../../components/motion/ScrollMotion";
import Raya from "../../components/brand/Raya";
import { email } from "../../data/site";

export const metadata = { title: "GTA VI — En preparación", description: "Preparamos contenido para GTA VI: mapeados, scripts y ropa, con la misma forma de trabajar que en GTA V.", alternates: { canonical: "/gta-vi" } };

export default function GtaViPage() {
  return <main id="contenido">
    <section className="catalogHero catalogHeroFlat tone-red gtaViHero">
      <Halftone className="halftoneTop"/>
      <Logo variant="silueta" title="" className="catalogHeroDupla"/>
      <div className="catalogHeroCopy"><div><p className="kicker">Leonida · Vice City</p><h1 data-split>GTA VI</h1></div></div>
      <Raya className="heroRaya"/>
    </section>
    <section className="viComing">
      <div className="viVisual viVisualFlat" aria-hidden="true"><Halftone corner color="var(--sunset-drive)"/><span className="viDrop">Drop 01</span></div>
      <div className="viCopy">
        <h2 data-split>En preparación</h2>
        <p data-reveal>Mapeados, scripts y ropa para tu servidor en Leonida. Aún no hay fecha de entrega.</p>
        <div className="viActions" data-reveal-group><a className="button primaryButton" href={`mailto:${email}?subject=GTA%20VI`}>Preguntar por GTA VI <Icon name="diagonal"/></a><StudioLink className="textLink" href="/gta-v">Ver tienda de GTA V <Icon name="arrow" size={18}/></StudioLink></div>
      </div>
    </section>
    <section className="viBand catalogBandFlat">
      <Halftone color="var(--vice-pink)"/>
      <div className="viBandCopy"><h2 data-split>Nos vemos en Leonida.</h2></div>
    </section>
    <ScrollMotion/>
  </main>;
}

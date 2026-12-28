import Media from "../../components/Media";
import StudioLink from "../../components/StudioLink";
import Icon from "../../components/Icon";
import ScrollMotion from "../../components/motion/ScrollMotion";
import Raya from "../../components/brand/Raya";
import { email } from "../../data/site";

export const metadata = { title: "GTA VI — En preparación", description: "Preparamos contenido para GTA VI: mapeados, scripts y ropa, con la misma forma de trabajar que en GTA V.", alternates: { canonical: "/gta-vi" } };

export default function GtaViPage() {
  return <main id="contenido">
    <section className="catalogHero gtaViHero" data-parallax-box>
      <Media src="/assets/gta-vi-hero.jpg" alt="Jason y Lucía, ilustración oficial de GTA VI" eager parallax={0.1} scale position="50% 30%"/>
      <div className="catalogHeroShade"/>
      <div className="catalogHeroCopy"><h1 data-split>GTA VI</h1></div>
      <Raya className="heroRaya"/>
    </section>
    <section className="viComing">
      <div className="viVisual" data-parallax-box data-img-reveal><Media src="/assets/gta-vi-portrait.jpg" alt="Personajes de GTA VI en el puerto de Vice City" sizes="(max-width: 800px) 100vw, 45vw" parallax={0.08}/></div>
      <div className="viCopy">
        <h2 data-split>En preparación</h2>
        <p data-reveal>Mapeados, scripts y ropa para tu servidor en Leonida. Aún no hay fecha de entrega.</p>
        <div className="viActions" data-reveal-group><a className="button primaryButton" href={`mailto:${email}?subject=GTA%20VI`}>Preguntar por GTA VI <Icon name="diagonal"/></a><StudioLink className="textLink" href="/gta-v">Ver tienda de GTA V <Icon name="arrow" size={18}/></StudioLink></div>
      </div>
    </section>
    <section className="viBand" data-parallax-box>
      <div className="viBandMedia" data-img-reveal="right"><Media src="/assets/gta-vi-leonida.jpg" alt="Dos personajes de GTA VI frente a una gasolinera al atardecer" sizes="100vw" parallax={0.12} position="50% 55%"/></div>
      <div className="viBandCopy"><h2 data-split>Nos vemos en Leonida.</h2></div>
    </section>
    <ScrollMotion/>
  </main>;
}

import Media from "../../../components/Media";
import Halftone from "../../../components/brand/Halftone";
import StudioLink from "../../../components/StudioLink";
import Icon from "../../../components/Icon";
import ScrollMotion from "../../../components/motion/ScrollMotion";
import Raya from "../../../components/brand/Raya";
import { email } from "../../../data/site";
import { alternates } from "../../../lib/i18n";
import { getDictionary } from "../../../dictionaries";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = getDictionary(lang).gtaVI;
  return { title: t.title, description: t.description, alternates: alternates("/gta-vi", lang) };
}

export default async function GtaViPage({ params }) {
  const { lang } = await params;
  const t = getDictionary(lang).gtaVI;
  return <main id="contenido">
    <section className="catalogHero gtaViHero" data-parallax-box>
      <Media src="/assets/gta-vi-hero.jpg" alt={t.heroAlt} eager parallax={0.1} scale position="50% 30%"/>
      <div className="catalogHeroShade"/>
      <div className="catalogHeroCopy"><h1 data-split>GTA VI</h1></div>
      <Raya className="heroRaya"/>
    </section>
    <section className="viComing">
      <div className="viVisual" data-parallax-box data-img-reveal><Media src="/assets/gta-vi-portrait.jpg" alt={t.portraitAlt} sizes="(max-width: 800px) 100vw, 45vw" parallax={0.08}/></div>
      <div className="viCopy">
        <h2 data-split>{t.coming}</h2>
        <p data-reveal>{t.text}</p>
        <div className="viActions" data-reveal-group><a className="button primaryButton" href={`mailto:${email}?subject=GTA%20VI`}>{t.ask} <Icon name="diagonal"/></a><StudioLink className="textLink" href="/gta-v">{t.seeV} <Icon name="arrow" size={18}/></StudioLink></div>
      </div>
    </section>
    <section className="viBand catalogBandFlat">
      <Halftone color="var(--vice-pink)"/>
      <div className="viBandCopy"><h2 data-split>{t.band}</h2></div>
    </section>
    <ScrollMotion/>
  </main>;
}

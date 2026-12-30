import "../../drop.css";
import GameHero from "../../../components/GameHero";
import Media from "../../../components/Media";
import Halftone from "../../../components/brand/Halftone";
import StudioLink from "../../../components/StudioLink";
import Icon from "../../../components/Icon";
import ScrollMotion from "../../../components/motion/ScrollMotion";
import BoardingPass from "../../../components/store/BoardingPass";
import { email } from "../../../data/site";
import { alternates } from "../../../lib/i18n";
import { getDictionary } from "../../../dictionaries";

// Lo que estamos preparando para GTA VI: una foto por categoría, sin productos todavía.
const PREP = [
  { id: "script", tone: "var(--glitch)", image: "/assets/gta-vi-portrait.jpg", position: "50% 30%" },
  { id: "map", tone: "var(--sunset-drive)", image: "/assets/gta-vi-leonida.jpg", position: "50% 55%" },
  { id: "clothing", tone: "var(--street-pop)", image: "/assets/gta-vi-palms.jpg", position: "50% 50%" },
];

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = getDictionary(lang).gtaVI;
  return { title: t.title, description: t.description, alternates: alternates("/gta-vi", lang) };
}

export default async function GtaViPage({ params }) {
  const { lang } = await params;
  const t = getDictionary(lang).gtaVI;
  return <main id="contenido">
    <GameHero word="GTA VI" images={["/assets/gta-vi-hero.jpg", "/assets/gta-vi-leonida.jpg", "/assets/gta-vi-palms.jpg"]} lead={t.band}/>
    <BoardingPass email={email}/>
    <section className="viPrep" aria-labelledby="vi-prep">
      <h2 id="vi-prep" className="viPrepTitle" data-reveal>{t.prepTitle}</h2>
      <div className="viPrepGrid">{PREP.map(item => <article key={item.id} className="viPrepCard" style={{ "--tone": item.tone }} data-reveal>
        <Media src={item.image} alt="" sizes="(max-width: 900px) 100vw, 33vw" position={item.position}/>
        <div className="viPrepInfo"><h3>{t.prep[item.id]}</h3><span><i/>{t.coming}</span></div>
      </article>)}</div>
    </section>
    <section className="viBand catalogBandFlat">
      <Halftone color="var(--vice-pink)"/>
      <div className="viBandCopy"><h2 data-split>{t.bandV}</h2><StudioLink className="textLink" href="/gta-v">{t.seeV} <Icon name="arrow" size={18}/></StudioLink></div>
    </section>
    <ScrollMotion/>
  </main>;
}

import "../../drop.css";
import StudioLink from "../../../components/StudioLink";
import StudioWindow from "../../../components/StudioWindow";
import ProductCover from "../../../components/store/ProductCover";
import Icon from "../../../components/Icon";
import ScrollMotion from "../../../components/motion/ScrollMotion";
import { products } from "../../../data/products";
import { socials } from "../../../data/site";
import { alternates } from "../../../lib/i18n";
import { i18n } from "../../../lib/translate";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const { t } = i18n(lang);
  return { title: t.studio.title, description: t.studio.description, alternates: alternates("/studio", lang) };
}

const discord = socials.find(social => social.id === "discord");
// Productos que se enseñan con Studio. Provisional: falta decidir qué productos irán con suscripción.
const WITH_STUDIO = products.filter(product => product.studio);
const STEP_ICONS = ["sliders", "eye", "upload"];

/*
 * GENTE Studio: qué es el configurador, cómo funciona, qué productos lo incluyen y en qué se diferencia
 * la compra única de la suscripción. Todavía no hay acceso: el botón principal lleva a los productos.
 */
export default async function StudioPage({ params }) {
  const { lang } = await params;
  const { t, category } = i18n(lang);
  const s = t.studio;
  return <main id="contenido" className="studioPage">
    <section className="studioHero">
      <div className="studioHeroCopy">
        <p className="kicker">GENTE Studio</p>
        <h1 data-split>{s.heading}</h1>
        <p className="studioLead" data-reveal>{s.lead}</p>
        <div className="studioActions" data-reveal>
          <StudioLink className="button primaryButton" href="/gta-v#catalogo">{s.cta} <Icon name="arrow" size={18}/></StudioLink>
          <a className="textLink" href={discord.href} target="_blank" rel="noopener noreferrer">{s.discord} <Icon name="diagonal" size={16}/></a>
        </div>
      </div>
      <div data-reveal><StudioWindow/></div>
    </section>

    <section className="studioBlock">
      <header className="studioHead" data-reveal><p className="kicker">{s.howKicker}</p><h2>{s.howTitle}</h2></header>
      <ol className="studioSteps" data-reveal-group>{s.steps.map(([title, text], i) => <li key={title}><span className="studioStepIcon"><Icon name={STEP_ICONS[i]} size={20}/></span><h3>{title}</h3><p>{text}</p></li>)}</ol>
    </section>

    <section className="studioBlock">
      <header className="studioHead studioHeadRow" data-reveal><div><p className="kicker">{s.productsKicker}</p><h2>{s.productsTitle}</h2></div><StudioLink className="textLink" href="/gta-v#catalogo">{s.seeAll} <Icon name="arrow" size={18}/></StudioLink></header>
      <div className="studioProducts" data-reveal-group>{WITH_STUDIO.map(product => <StudioLink key={product.id} className="studioProduct" href={`/gta-v?p=${product.id}`}>
        <div className="studioProductCover"><ProductCover product={product}/></div>
        <div className="studioProductInfo"><strong>{product.name}</strong><span>{category(product).label}</span></div>
      </StudioLink>)}</div>
    </section>

    <section className="studioBlock">
      <header className="studioHead" data-reveal><p className="kicker">{s.compareKicker}</p><h2>{s.compareTitle}</h2></header>
      <div className="studioTableWrap" data-reveal>
        <table className="studioTable">
          <thead><tr><th scope="col"><span className="srOnly">{s.compareTitle}</span></th><th scope="col">{s.once}</th><th scope="col" className="isStudio">{s.subscription}</th></tr></thead>
          <tbody>{s.rows.map(([label, once]) => <tr key={label}><th scope="row">{label}</th><td>{once ? <Icon name="check" size={18}/> : <span aria-label={s.no}>—</span>}</td><td className="isStudio"><Icon name="check" size={18}/></td></tr>)}</tbody>
        </table>
        <p className="studioNote">{s.note}</p>
      </div>
    </section>
    <ScrollMotion/>
  </main>;
}

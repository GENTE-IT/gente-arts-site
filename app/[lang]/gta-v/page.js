import "../../drop.css";
import ProductCatalog from "../../../components/ProductCatalog";
import GameHero from "../../../components/GameHero";
import Halftone from "../../../components/brand/Halftone";
import Icon from "../../../components/Icon";
import ScrollMotion from "../../../components/motion/ScrollMotion";
import { products, fullName } from "../../../data/products";
import { email } from "../../../data/site";
import { alternates } from "../../../lib/i18n";
import { i18n } from "../../../lib/translate";

// A shared link with ?p=<id> previews that card (title, description and the
// card image from /og/[id]) instead of the generic page.
export async function generateMetadata({ params, searchParams }) {
  const [{ lang }, { p }] = await Promise.all([params, searchParams]);
  const { t, category, describe } = i18n(lang);
  const pageMetadata = { title: t.gtaV.title, description: t.gtaV.description, alternates: alternates("/gta-v", lang) };
  const product = products.find(product => product.id === p);
  if (!product) return pageMetadata;
  const title = fullName(product);
  const description = `${t.gtaV.productDescription(category(product).label, product.gameLabel)} · ${product.resource} v${product.version}. ${describe(product).description}`;
  const image = { url: `/og/${product.id}`, width: 1200, height: 630, alt: t.gtaV.cardAlt(title) };
  return { ...pageMetadata, title, description, openGraph: { title: `${title} — GENTE.ARTS`, description, images: [image] }, twitter: { card: "summary_large_image", title, images: [image.url] } };
}

export default async function GtaVPage({ params }) {
  const { lang } = await params;
  const { t } = i18n(lang);
  return <main id="contenido">
    <GameHero word="GTA V" images={["/assets/gta-v-hero.jpg", "/assets/vinewood-sign.jpg", "/assets/vice-city-sunset.jpg"]} lead={t.gtaV.lead}/>
    <ProductCatalog products={products.filter(product => product.game === "gta-v")}/>
    <section className="catalogBand catalogBandFlat">
      <Halftone color="var(--mint-pixel)"/>
      <div className="catalogBandCopy"><h2 data-split>{t.gtaV.custom}</h2><p data-reveal>{t.gtaV.customText}</p><a className="button primaryButton" href={`mailto:${email}?subject=${encodeURIComponent(t.gtaV.customSubject)}`} data-reveal>{t.gtaV.contact} <Icon name="diagonal"/></a></div>
    </section>
    <ScrollMotion/>
  </main>;
}

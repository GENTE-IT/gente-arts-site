import ProductCatalog from "../../../components/ProductCatalog";
import Media from "../../../components/Media";
import Halftone from "../../../components/brand/Halftone";
import Icon from "../../../components/Icon";
import ScrollMotion from "../../../components/motion/ScrollMotion";
import { products, fullName } from "../../../data/products";
import { email } from "../../../data/site";
import Raya from "../../../components/brand/Raya";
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
    <section className="catalogHero gtaVHero" data-parallax-box>
      <Media src="/assets/gta-v-hero.jpg" alt={t.gtaV.heroAlt} eager parallax={0.1} scale position="50% 45%"/>
      <div className="catalogHeroShade"/>
      <div className="catalogHeroCopy">
        <div><p className="kicker">FiveM · ESX / QBCore</p><h1 data-split>GTA V</h1></div>
        <a href="#catalogo" className="circleArrow" aria-label={t.gtaV.toCatalog}><Icon name="down"/></a>
      </div>
      <Raya className="heroRaya"/>
    </section>
    <ProductCatalog products={products.filter(product => product.game === "gta-v")}/>
    <section className="catalogBand catalogBandFlat">
      <Halftone color="var(--sunset-drive)"/>
      <div className="catalogBandCopy"><h2 data-split>{t.gtaV.custom}</h2><a className="button primaryButton" href={`mailto:${email}?subject=${encodeURIComponent(t.gtaV.customSubject)}`} data-reveal>{t.gtaV.contact} <Icon name="diagonal"/></a></div>
    </section>
    <ScrollMotion/>
  </main>;
}

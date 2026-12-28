import ProductCatalog from "../../components/ProductCatalog";
import Halftone from "../../components/brand/Halftone";
import Logo from "../../components/brand/Logo";
import Icon from "../../components/Icon";
import ScrollMotion from "../../components/motion/ScrollMotion";
import { products, fullName, categoryOf } from "../../data/products";
import { email } from "../../data/site";
import Raya from "../../components/brand/Raya";

const pageMetadata = { title: "GTA V", description: "Tienda de scripts, mapeados y ropa para GTA V (FiveM), compatibles con ESX y QBCore.", alternates: { canonical: "/gta-v" } };

// A shared link with ?p=<id> previews that card (title, description and the
// card image from /og/[id]) instead of the generic page.
export async function generateMetadata({ searchParams }) {
  const { p } = await searchParams;
  const product = products.find(product => product.id === p);
  if (!product) return pageMetadata;
  const title = fullName(product);
  const description = `${categoryOf(product).label} para ${product.gameLabel} · ${product.resource} v${product.version}. ${product.description}`;
  const image = { url: `/og/${product.id}`, width: 1200, height: 630, alt: `Tarjeta de acceso ${title}` };
  return { ...pageMetadata, title, description, openGraph: { title: `${title} — GENTE.ARTS`, description, images: [image] }, twitter: { card: "summary_large_image", title, images: [image.url] } };
}

export default function GtaVPage() {
  return <main id="contenido">
    <section className="catalogHero catalogHeroFlat tone-teal gtaVHero">
      <Halftone className="halftoneTop"/>
      <Logo variant="silueta" title="" className="catalogHeroDupla"/>
      <div className="catalogHeroCopy">
        <div><p className="kicker">FiveM · ESX / QBCore</p><h1 data-split>GTA V</h1></div>
        <a href="#catalogo" className="circleArrow" aria-label="Ir al catálogo"><Icon name="down"/></a>
      </div>
      <Raya className="heroRaya"/>
    </section>
    <ProductCatalog products={products.filter(product => product.game === "gta-v")}/>
    <section className="catalogBand catalogBandFlat">
      <Halftone color="var(--sunset-drive)"/>
      <div className="catalogBandCopy"><h2 data-split>Proyectos a medida</h2><a className="button mintButton" href={`mailto:${email}?subject=Proyecto%20a%20medida`} data-reveal>Contactar <Icon name="diagonal"/></a></div>
    </section>
    <ScrollMotion/>
  </main>;
}

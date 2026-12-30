import Icon from "../../../components/Icon";
import Raya from "../../../components/brand/Raya";
import SupportSearch from "../../../components/SupportSearch";
import ScrollMotion from "../../../components/motion/ScrollMotion";
import { products } from "../../../data/products";
import { email, socials } from "../../../data/site";
import { alternates } from "../../../lib/i18n";
import { i18n } from "../../../lib/translate";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const { t } = i18n(lang);
  return { title: t.support.title, description: t.support.description, alternates: alternates("/support", lang) };
}

const discord = socials.find(social => social.id === "discord");

/*
 * Soporte: una sola página para todo lo que no es comprar. Preguntas frecuentes, Docs por producto
 * (lo básico de instalación a partir de los datos del catálogo), contacto y licencias.
 */
export default async function Support({ params }) {
  const { lang } = await params;
  const { t, category, deps, date } = i18n(lang);
  const s = t.support;
  const tiles = [["faq", "plus"], ["docs", "monitor"], ["contacto", "mail"], ["licencias", "check"]];
  return <main id="contenido" className="helpPage">
    <div className="helpIntro">
      <h1 data-split>{s.heading}</h1>
      <p data-reveal>{s.lead}</p>
      <div data-reveal><SupportSearch/></div>
    </div>
    <nav className="supportTiles" aria-label={s.title} data-reveal-group>{tiles.map(([id, icon]) => <a key={id} href={`#${id}`}><span><Icon name={icon} size={20}/></span><strong>{s.tiles[id][0]}</strong><small>{s.tiles[id][1]}</small></a>)}</nav>

    <section className="helpLayout" id="faq" data-search-group><div data-reveal><h2>{s.faqTitle}</h2></div><div className="faqList" data-reveal-group>{s.faq.map(([question, answer]) => <details key={question} data-search><summary>{question}<Icon name="plus" size={18}/></summary><p>{answer}</p></details>)}</div></section>

    <section className="helpLayout" id="docs" data-search-group>
      <div data-reveal><h2>{s.docsTitle}</h2><p className="helpLead">{s.docsLead}</p></div>
      <div className="docsList" data-reveal-group>{products.map(product => {
        const kind = category(product);
        return <details key={product.id} className="docItem" id={`docs-${product.id}`} data-search>
          <summary><span className="docName"><Raya band={kind.band}/>{product.name}</span><span className="docMeta">{kind.label} · v{product.version}</span><Icon name="plus" size={18}/></summary>
          <div className="docBody">
            <dl className="docSpecs">
              <div><dt>{s.compat}</dt><dd>{product.compat.join(" / ")}</dd></div>
              <div><dt>{s.dependencies}</dt><dd>{deps(product).join(", ")}</dd></div>
              <div><dt>{s.version}</dt><dd>{product.version}</dd></div>
              <div><dt>{s.updated}</dt><dd>{date(product.updated)}</dd></div>
            </dl>
            <p className="docLabel">{s.install}</p>
            <ol className="docSteps">{s.installSteps(product.resource).map(step => <li key={step}>{step}</li>)}</ol>
            <pre className="docCode"><code>ensure {product.resource}</code></pre>
          </div>
        </details>;
      })}</div>
    </section>

    <section className="supportBand" id="contacto">
      <div data-reveal><h2>{s.contactTitle}</h2></div>
      <div data-reveal-group><p className="helpLead">{s.contactLead}</p><div className="supportActions"><a className="button darkButton" href={discord.href} target="_blank" rel="noopener noreferrer">{s.discord} <Icon name="discord" size={18}/></a><a className="button outlineButton" href={`mailto:${email}`}>{s.email} <Icon name="diagonal"/></a></div></div>
    </section>

    <section className="helpLayout licenseSection" id="licencias"><div data-reveal><h2>{s.licensesTitle}</h2></div><div data-reveal-group>{s.licenses.map(text => <p key={text}>{text}</p>)}<a className="button darkButton" href={`mailto:${email}?subject=${encodeURIComponent(s.licenseSubject)}`}>{s.licenseAsk} <Icon name="diagonal"/></a></div></section>
    <ScrollMotion/>
  </main>;
}

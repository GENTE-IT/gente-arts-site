"use client";

import StudioLink from "../StudioLink";
import StudioWindow from "../StudioWindow";
import Icon from "../Icon";
import { useI18n } from "../I18nProvider";

// Cierre del capítulo GTA V en la portada: qué es GENTE Studio, con la misma ventana interactiva de su página.
export default function StudioTeaser() {
  const { t } = useI18n();
  return <section className="dropStudio" aria-labelledby="studio-title">
    <div className="dropStudioCopy">
      <p className="fanKicker" data-reveal="fade">GENTE Studio</p>
      <h2 id="studio-title" className="gridTitle" data-reveal>{t.studio.heading}</h2>
      <p className="fanLead" data-reveal>{t.view.studioText}</p>
      <StudioLink className="button primaryButton" href="/studio" data-reveal>{t.view.studioCta} <Icon name="arrow" size={18}/></StudioLink>
    </div>
    <div data-reveal><StudioWindow/></div>
  </section>;
}

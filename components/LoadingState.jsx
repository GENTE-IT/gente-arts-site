"use client";

import Raya from "./brand/Raya";
import { useI18n } from "./I18nProvider";

// Loading screen (manual, ch. 12 and 16): the raya is the progress bar and
// fills from left to right; the state reads in IBM Plex Sans.
export default function LoadingState({ catalog = false }) {
  const { t } = useI18n();
  return <main className="loadingPage" id="contenido" aria-busy="true">
    <div className="loadingIdentity"><p className="kicker">{catalog ? t.loadingPage.shop : t.common.loading}</p><div className="loadingBar" role="progressbar" aria-label={t.common.loading}><Raya/></div><p>{t.loadingPage.wait}</p></div>
    <div className="loadingBanner skeleton" aria-hidden="true"/>
    <div className="loadingLines" aria-hidden="true"><div className="skeleton"/><div className="skeleton"/></div>
    <div className="loadingCards" aria-hidden="true">{[1, 2, 3].map(item => <div key={item}><div className="skeleton"/><span className="skeleton"/></div>)}</div>
  </main>;
}

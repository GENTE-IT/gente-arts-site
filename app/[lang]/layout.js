import "../globals.css";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import ShopProvider from "../../components/ShopProvider";
import ThemeProvider, { themeBootScript } from "../../components/ThemeProvider";
import I18nProvider from "../../components/I18nProvider";
import { SiteHeader, SiteFooter } from "../../components/SiteShell";
import Cursor from "../../components/Cursor";
import { LOCALES, OG_LOCALE, alternates, hasLocale } from "../../lib/i18n";
import { getDictionary } from "../../dictionaries";

const archiv = localFont({
  src: [
    { path: "../fonts/ArchivGrotesk-SemiBold.otf", weight: "600" },
    { path: "../fonts/ArchivGrotesk-Bold.otf", weight: "700" },
  ],
  variable: "--font-archiv",
  display: "swap",
});

const plex = localFont({
  src: [
    { path: "../fonts/IBMPlexSans-Regular.ttf", weight: "400" },
    { path: "../fonts/IBMPlexSans-Medium.ttf", weight: "500" },
    { path: "../fonts/IBMPlexSans-SemiBold.ttf", weight: "600" },
    { path: "../fonts/IBMPlexSans-Bold.ttf", weight: "700" },
  ],
  variable: "--font-plex",
  display: "swap",
});

// Una versión estática de la web por idioma; un idioma desconocido da 404.
export const dynamicParams = false;
export function generateStaticParams() { return LOCALES.map(lang => ({ lang })); }

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = getDictionary(lang).meta;
  return {
    metadataBase: new URL("https://gente-arts-site-psi.vercel.app"),
    title: { default: t.title, template: "%s | GENTE.ARTS" },
    description: t.description,
    alternates: alternates("/", lang),
    // Preview images come from app/opengraph-image.js (site) and /og/[id] (per card).
    openGraph: { title: t.ogTitle, description: t.ogDescription, locale: OG_LOCALE[lang], type: "website", siteName: "GENTE.ARTS" },
    twitter: { card: "summary_large_image", title: t.ogTitle },
  };
}

export const viewport = { themeColor: [{ media: "(prefers-color-scheme: light)", color: "#ffffff" }, { media: "(prefers-color-scheme: dark)", color: "#08121A" }], width: "device-width", initialScale: 1 };

export default async function RootLayout({ children, params }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  return <html lang={lang} className={`${archiv.variable} ${plex.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: themeBootScript }}/></head><body><I18nProvider lang={lang}><ThemeProvider><ShopProvider><a className="skipLink" href="#contenido">{t.common.skip}</a><SiteHeader/>{children}<SiteFooter lang={lang}/><Cursor/></ShopProvider></ThemeProvider></I18nProvider></body></html>;
}

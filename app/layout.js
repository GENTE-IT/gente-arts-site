import "./globals.css";
import localFont from "next/font/local";
import ShopProvider from "../components/ShopProvider";
import ThemeProvider, { themeBootScript } from "../components/ThemeProvider";
import { SiteHeader, SiteFooter } from "../components/SiteShell";

const archiv = localFont({
  src: [
    { path: "./fonts/ArchivGrotesk-SemiBold.otf", weight: "600" },
    { path: "./fonts/ArchivGrotesk-Bold.otf", weight: "700" },
  ],
  variable: "--font-archiv",
  display: "swap",
});

const plex = localFont({
  src: [
    { path: "./fonts/IBMPlexSans-Regular.ttf", weight: "400" },
    { path: "./fonts/IBMPlexSans-Medium.ttf", weight: "500" },
    { path: "./fonts/IBMPlexSans-SemiBold.ttf", weight: "600" },
    { path: "./fonts/IBMPlexSans-Bold.ttf", weight: "700" },
  ],
  variable: "--font-plex",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://gente-arts-site-psi.vercel.app"),
  title: { default: "GENTE.ARTS — Scripts, mapeados y ropa para tu servidor", template: "%s | GENTE.ARTS" },
  description: "Estudio de software y diseño para servidores de rol: scripts, mapeados y ropa para GTA V (FiveM). Preparamos contenido para GTA VI.",
  // Preview images come from app/opengraph-image.js (site) and /og/[id] (per card).
  openGraph: { title: "GENTE.ARTS — Hecho por gente, para tu servidor.", description: "Scripts, mapeados y ropa para tu servidor.", locale: "es_ES", type: "website", siteName: "GENTE.ARTS" },
  twitter: { card: "summary_large_image", title: "GENTE.ARTS — Hecho por gente, para tu servidor." }
};

export const viewport = { themeColor: [{ media: "(prefers-color-scheme: light)", color: "#ffffff" }, { media: "(prefers-color-scheme: dark)", color: "#08121A" }], width: "device-width", initialScale: 1 };

export default function RootLayout({ children }) {
  return <html lang="es" className={`${archiv.variable} ${plex.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: themeBootScript }}/></head><body><ThemeProvider><ShopProvider><a className="skipLink" href="#contenido">Saltar al contenido</a><SiteHeader/>{children}<SiteFooter/></ShopProvider></ThemeProvider></body></html>;
}

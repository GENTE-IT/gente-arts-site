import "./globals.css";
import { Archivo, IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";
import ShopProvider from "../components/ShopProvider";
import ThemeProvider, { themeBootScript } from "../components/ThemeProvider";
import { SiteHeader, SiteFooter } from "../components/SiteShell";

// Typography from the «gente-arch-OK» document: Archiv Grotesk for headlines,
// buttons and menus (Archivo from Google Fonts stands in until the licensed
// files arrive), IBM Plex Sans for text and interface, JetBrains Mono for
// versions, resource names and labels.
const archivo = Archivo({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-archivo", display: "swap" });
const plex = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-plex", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap", weight: ["400", "500"] });

export const metadata = {
  metadataBase: new URL("https://gente-arts-site-psi.vercel.app"),
  title: { default: "GENTE.ARTS — Scripts, mapeados y ropa para tu servidor", template: "%s | GENTE.ARTS" },
  description: "Estudio de software y diseño para servidores de rol: scripts, mapeados y ropa para GTA V (FiveM). Preparamos contenido para GTA VI.",
  // Preview images come from app/opengraph-image.js (site) and /og/[id] (per card).
  openGraph: { title: "GENTE.ARTS — Hecho por gente, para tu servidor.", description: "Scripts, mapeados y ropa para tu servidor.", locale: "es_ES", type: "website", siteName: "GENTE.ARTS" },
  twitter: { card: "summary_large_image", title: "GENTE.ARTS — Hecho por gente, para tu servidor." }
};

export const viewport = { themeColor: [{ media: "(prefers-color-scheme: light)", color: "#F5F4F0" }, { media: "(prefers-color-scheme: dark)", color: "#0A0A0C" }], width: "device-width", initialScale: 1 };

export default function RootLayout({ children }) {
  return <html lang="es" className={`${archivo.variable} ${plex.variable} ${mono.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: themeBootScript }}/></head><body><ThemeProvider><ShopProvider><a className="skipLink" href="#contenido">Saltar al contenido</a><SiteHeader/>{children}<SiteFooter/></ShopProvider></ThemeProvider></body></html>;
}

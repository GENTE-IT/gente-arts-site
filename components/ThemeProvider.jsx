"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

/*
 * Tema: «system» (por defecto, sigue al dispositivo y cambia con él), «light» o «dark».
 * Una elección manual se guarda en localStorage ("gente-theme"); «system» la borra.
 * El script del layout aplica data-theme en <html> antes del primer pintado para que no haya destello;
 * este proveedor mantiene React sincronizado y escucha los cambios del sistema.
 */
export const THEME_KEY = "gente-theme";
const QUERY = "(prefers-color-scheme: dark)";
const ThemeContext = createContext({ mode: "system", theme: "light", setMode: () => {} });
export const useTheme = () => useContext(ThemeContext);

const systemTheme = () => (window.matchMedia(QUERY).matches ? "dark" : "light");

export default function ThemeProvider({ children }) {
  const [mode, setModeState] = useState("system");
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    let stored = null;
    try { stored = localStorage.getItem(THEME_KEY); } catch {}
    setModeState(stored === "light" || stored === "dark" ? stored : "system");
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  }, []);

  // Con «system», la web cambia sola si el usuario cambia el modo del dispositivo.
  useEffect(() => {
    if (mode !== "system") return;
    const media = window.matchMedia(QUERY);
    const sync = () => { const next = systemTheme(); document.documentElement.dataset.theme = next; setTheme(next); };
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, [mode]);

  const setMode = useCallback(next => {
    const resolved = next === "system" ? systemTheme() : next;
    document.documentElement.dataset.theme = resolved;
    try { if (next === "system") localStorage.removeItem(THEME_KEY); else localStorage.setItem(THEME_KEY, next); } catch {}
    setModeState(next);
    setTheme(resolved);
  }, []);

  return <ThemeContext.Provider value={{ mode, theme, setMode }}>{children}</ThemeContext.Provider>;
}

// Se ejecuta antes de hidratar (ver app/[lang]/layout.js): elección guardada o, si no hay, la del sistema.
export const themeBootScript = `(function(){try{var t=localStorage.getItem("${THEME_KEY}");if(t!=="light"&&t!=="dark"){t=window.matchMedia("${QUERY}").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){}})();`;

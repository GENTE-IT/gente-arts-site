"use client";

import Icon from "./Icon";
import { useTheme } from "./ThemeProvider";
import { useI18n } from "./I18nProvider";

const MODES = [["system", "monitor"], ["light", "sun"], ["dark", "moon"]];

// Selector de tema en tres opciones (Sistema por defecto). Se usa en el menú de perfil y en el menú móvil.
export default function ThemeToggle({ className = "" }) {
  const { mode, setMode } = useTheme();
  const { t } = useI18n();
  return <div className={`themeModes ${className}`} role="radiogroup" aria-label={t.profile.theme}>
    {MODES.map(([value, icon]) => <button key={value} type="button" role="radio" aria-checked={mode === value} className={mode === value ? "isOn" : ""} onClick={() => setMode(value)}><Icon name={icon} size={16}/>{t.profile[value]}</button>)}
  </div>;
}

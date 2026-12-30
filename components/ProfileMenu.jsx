"use client";

import HeaderMenu from "./HeaderMenu";
import Icon from "./Icon";
import ThemeToggle from "./ThemeToggle";
import { useI18n } from "./I18nProvider";

// Perfil: de momento, el tema y el acceso (Cfx.re / Discord) marcado como próximamente.
export default function ProfileMenu() {
  const { t } = useI18n();
  return <HeaderMenu className="profileMenu" label={t.profile.label} icon={<Icon name="user" size={19}/>}>
    {() => <>
      <p className="headerPanelLabel">{t.profile.theme}</p>
      <ThemeToggle/>
      <div className="headerPanelRow"><span>{t.profile.signIn}</span><small>{t.profile.soon}</small></div>
    </>}
  </HeaderMenu>;
}

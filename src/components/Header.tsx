"use client";

import { languageOptions } from "@/lib/i18n";
import { usePreferences } from "@/components/AppPreferences";
import Link from "next/link";

export default function Header() {
  const { language, setLanguage, theme, setTheme, t } = usePreferences();

  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link href="/#home" className="brand" aria-label={t(language, "brandHome")}>
          <span className="brand-mark">RT</span>
          <span className="brand-copy"><strong>RAJE</strong><small>TOURS & TRAVELS</small></span>
        </Link>
        <nav className="main-nav" aria-label={t(language, "navigation")}>
          <Link href="/#home">{t(language, "home")}</Link>
          <Link href="/#cars">{t(language, "ourCars")}</Link>
          <Link href="/#routes">{t(language, "routes")}</Link>
          <Link href="/#about">{t(language, "aboutUs")}</Link>
          <Link href="/#contact">{t(language, "contact")}</Link>
        </nav>
        <div className="nav-controls">
          <label className="language-select">
            <span className="sr-only">{t(language, "language")}</span>
            <select value={language} onChange={(event) => setLanguage(event.target.value as typeof language)} aria-label={t(language, "language")}>
              {languageOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
            </select>
          </label>
          <button
            className="theme-toggle"
            type="button"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            aria-label={t(language, theme === "light" ? "switchToDark" : "switchToLight")}
            title={t(language, theme === "light" ? "switchToDark" : "switchToLight")}
          >
            <span aria-hidden="true">{theme === "light" ? "◐" : "☀"}</span>
          </button>
        </div>
        <Link className="nav-cta" href="/#booking">{t(language, "bookCab")} <span aria-hidden="true">↗</span></Link>
      </div>
    </header>
  );
}

"use client";

import { data } from "../lib/data";
import { useTranslations } from "next-intl";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "../i18n/navigation";


export default function Navbar() {

  const t = useTranslations("Home");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const toggleTheme = () => {
    const root = document.documentElement;
    const dark = getComputedStyle(root).colorScheme === "dark";
    root.setAttribute("data-theme", dark ? "light" : "dark");
  };


  const langToggle = () => {
    router.replace(pathname, { locale: locale === "fr" ? "en" : "fr" });
  }

  return (
    <nav>
      <div className="logo"> Mr {data.name.split(" ")[0]} <span></span></div>
      <div className="nl">
        <a href="#projets">{t("project")}</a>
        <a href="#contact">{t("contact")}</a>

        <button className="toggle" type="button" onClick={toggleTheme} aria-label="Changer de thème">◐</button>
        <button
          type="button"
          onClick={langToggle}
          aria-label={locale === "fr" ? "Switch to English" : "Passer en français"}
          className="cursor-pointer rounded-full border border-gray-300 px-3 py-1 text-xs font-semibold tracking-wide text-gray-700 transition duration-200 ease-in hover:border-green-700 hover:bg-green-700 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700 active:scale-95"
        >
          {locale === "fr" ? "EN" : "FR"}
        </button>
      </div>
    </nav>
  );
}

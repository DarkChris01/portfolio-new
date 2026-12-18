import { useTranslations } from "next-intl";
import { STACK } from "../lib/data";

export default function Hero() {
  const t = useTranslations("Home");

  return (
    <>
      <header className="hero">
        <div>
          <span className="tag"><i />{t("title")} · {t("available")}</span>
          <h1>{t.rich("heading", { em: (chunks) => <em>{chunks}</em> })}</h1>
          <p className="lead">{t("lead")}</p>
          <div className="cta">
            <a className="btn s" href="/cv.pdf" download>{t("cv")}</a>
            <a className="btn p" href="#contact">{t("contact")}</a>
          </div>
        </div>
        <div className="avatar">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="bg-gray-700" src="/avatar.png" alt={t("avatarAlt")} />
          <span className="chip c1">⚡ {t("chipApps")}</span>
          <span className="chip c2">🧩 {t("chipAutomation")}</span>
          <span className="chip c3">{t("chipAgent")}</span>
        </div>
      </header>

      <div className="mq">
        <div>{[...STACK, ...STACK].map((s, i) => <span key={i}>{s}</span>)}</div>
      </div>
    </>
  );
}
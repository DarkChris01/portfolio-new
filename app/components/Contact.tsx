"use client";
import { useState } from "react";
import { data } from "../lib/data";
import { useTranslations } from "next-intl";

const TYPES = ["web", "mobile", "api", "agent", "automation", "tool", "other"] as const;

type FormProps = { name: string; email: string; type: "web" | "mobile" | "api" | "agent" | "automation" | "tool" | "other"; message: string };

export default function Contact() {
  const [form, setForm] = useState<FormProps>({ name: "", email: "", type: TYPES[0], message: "" });
  const [error, setError] = useState("");

  const set = (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm({ ...form, [k]: e.target.value });
      setError("");
    };

  const text = () =>
    `Bonjour, je suis ${form.name || "…"}.\nProjet : ${form.type}\n\n${form.message}`.trim();

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !/^\S+@\S+\.\S+$/.test(form.email) || form.message.trim().length < 10) {
      setError("Renseignez votre nom, un email valide et un message d’au moins 10 caractères.");
      return;
    }
    const body = `${text()}\n\nMon email : ${form.email}`;
    window.location.href = `mailto:${data.email}?subject=${encodeURIComponent(`Projet ${form.type} — ${form.name}`)}&body=${encodeURIComponent(body)}`;
  };

  const wa = `https://wa.me/${data.whatsapp}?text=${encodeURIComponent(text())}`;

  const t = useTranslations("Contact");
  const tp = useTranslations("platform");

  return (
    <section className="contact" id="contact">
      <div className="c-info">
        <h2>{t("title")}</h2>
        <p>{t("lead")}</p>
        <a className="bg-green-700 btn wa hover:bg-green-800 transition duration-200 ease-in" href={wa} target="_blank" rel="noopener noreferrer">{t("whatsapp")}</a>
      </div>

      <form className="c-form" onSubmit={send} noValidate>
        <div className="row">
          <label>{t("name")}<input value={form.name} onChange={set("name")} placeholder={t("namePh")} autoComplete="name" /></label>
          <label>{t("email")}<input type="email" value={form.email} onChange={set("email")} placeholder={t("emailPh")} autoComplete="email" /></label>
        </div>

        <div className="pills" role="radiogroup" aria-label={t("typeLabel")}>
          {TYPES.map((type) => (
            <button key={type} type="button" role="radio" aria-checked={form.type === type}
              className={form.type === type ? "btn p" : ""} onClick={() => setForm({ ...form, type })}>{tp(`${type}`)}</button>
          ))}
        </div>

        <label>{t("message")}<textarea rows={5} value={form.message} onChange={set("message")} placeholder={t("messagePh")} /></label>

        {error && <p className="c-err" role="alert">{error}</p>}
        <button className="btn p" type="submit">{t("submit")}</button>
      </form>
    </section>
  );
}

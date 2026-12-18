"use client";
import { useEffect, useRef, useState } from "react";
import { App } from "../lib/data";
import { appArt } from "../lib/art";
import { useTranslations } from "next-intl";

export default function ProjectCard({ app, index }: { app: App; index: number }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [visible, setVisible] = useState(false);
  const t = useTranslations("Apps");
  const tc = useTranslations("Card");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); io.disconnect(); }
    }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const onMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };

  return (
    <a
      ref={ref}
      href={app.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`card ${app.size}${visible ? " in" : ""}`}
      style={{ transitionDelay: `${(index % 3) * 80}ms` }}
      onPointerMove={onMove}
    >
      <div className="shot">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={appArt(app.colors, app.mock)} alt={`Aperçu de ${app.title}`} />
      </div>
      <div className="body">
        <h3>{app.title}</h3>
        <p>{t(app.id)}</p>
        <div className="chips">{app.stack.map((s) => <span key={s}>{s}</span>)}</div>
        {app.url && <div className="go">{tc("open")}</div>}
      </div>
    </a>
  );
}

import { avatarArt } from "../lib/art";
import { STACK } from "../lib/data";

export default function Hero() {
  return (
    <>
      <header className="hero">
        <div>
          <span className="tag"><i />Développeur full-stack · disponible</span>
          <h1>Des <em>applications</em> pensées pour durer.</h1>
          <p className="lead">Next.js, NestJS, React Native. Voici les applications que j’ai mises en place — ouvrez-les directement.</p>
          <div className="cta">
            <a className="btn p" href="#projets">Voir les projets</a>
            <a className="btn s" href="#contact">Me contacter</a>
          </div>
        </div>
        <div className="avatar">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={avatarArt} alt="Portrait temporaire" />
          <span className="chip c1">⚡ Next.js</span>
          <span className="chip c2">🧩 NestJS</span>
        </div>
      </header>

      <div className="mq">
        <div>{[...STACK, ...STACK].map((s, i) => <span key={i}>{s}</span>)}</div>
      </div>
    </>
  );
}

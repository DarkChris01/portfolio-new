// Images temporaires (SVG) — à supprimer quand vous avez vos vraies captures.
import type { App } from "./data";

const uri = (svg: string) => "data:image/svg+xml," + encodeURIComponent(svg);

export function appArt(k: App["colors"], m: App["mock"]) {
  const win = `<rect x="70" y="60" width="660" height="330" rx="22" fill="#fff" fill-opacity=".92"/><circle cx="102" cy="90" r="6" fill="#ff5f57"/><circle cx="124" cy="90" r="6" fill="#febc2e"/><circle cx="146" cy="90" r="6" fill="#28c840"/>`;
  const parts: Record<App["mock"], string> = {
    site: win + `<rect x="100" y="124" width="300" height="24" rx="8" fill="${k[0]}"/><rect x="100" y="162" width="220" height="12" rx="6" fill="#d9d9e3"/>` +
      [0, 1, 2].map((i) => `<rect x="${100 + i * 210}" y="214" width="190" height="150" rx="14" fill="${k[i % 2]}" fill-opacity=".${3 + i}"/>`).join(""),
    dash: win + `<rect x="100" y="120" width="120" height="250" rx="12" fill="#ececf3"/>` +
      [0, 1, 2].map((i) => `<rect x="${240 + i * 150}" y="120" width="135" height="70" rx="12" fill="${k[0]}" fill-opacity="${0.25 + i * 0.2}"/>`).join("") +
      [0, 1, 2, 3, 4, 5].map((i) => { const h = 40 + ((i * 37) % 90); return `<rect x="${250 + i * 65}" y="${360 - h}" width="40" height="${h}" rx="8" fill="${k[1]}"/>`; }).join(""),
    api: `<rect x="90" y="70" width="620" height="310" rx="22" fill="#14131a" fill-opacity=".9"/>` +
      [160, 320, 240, 380, 200, 280].map((w, i) => `<rect x="130" y="${110 + i * 40}" width="${w}" height="14" rx="7" fill="${i % 2 ? k[1] : "#fff"}" fill-opacity="${i % 2 ? 1 : 0.7}"/>`).join(""),
    badge: `<rect x="290" y="40" width="220" height="370" rx="26" fill="#fff" fill-opacity=".94"/><rect x="330" y="90" width="140" height="140" rx="70" fill="${k[0]}" fill-opacity=".6"/><rect x="340" y="260" width="120" height="14" rx="7" fill="#ccc"/><rect x="360" y="290" width="80" height="10" rx="5" fill="#ddd"/><rect x="340" y="330" width="120" height="50" rx="10" fill="#14131a"/>`,
    nodes: `<g stroke="#fff" stroke-width="3" stroke-opacity=".6"><path d="M400 225L220 130M400 225L580 130M400 225L220 330M400 225L580 330"/></g><circle cx="400" cy="225" r="46" fill="#fff"/>` +
      [[220, 130], [580, 130], [220, 330], [580, 330]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="30" fill="#fff" fill-opacity=".85"/>`).join(""),
  };
  return uri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${k[0]}"/><stop offset="1" stop-color="${k[1]}"/></linearGradient></defs><rect width="800" height="450" fill="url(#g)"/><circle cx="700" cy="40" r="160" fill="#fff" fill-opacity=".12"/>${parts[m]}</svg>`);
}

export const avatarArt = uri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6a5cff"/><stop offset=".6" stop-color="#ff6b9d"/><stop offset="1" stop-color="#00c9a7"/></linearGradient></defs><rect width="400" height="400" fill="url(#a)"/><circle cx="200" cy="155" r="62" fill="#fff" fill-opacity=".9"/><path d="M70 400c10-100 70-150 130-150s120 50 130 150z" fill="#fff" fill-opacity=".9"/></svg>`);

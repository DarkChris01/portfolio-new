export type App = {
  id: string;
  size: "s2" | "s4" | "s6";
  title: string;
  desc: string;
  stack: string[];
  url?: string;
  colors: [string, string];
  mock: "site" | "dash" | "api" | "badge" | "nodes";
};

export const APPS: App[] = [
  { id: "immoWeb", size: "s4", title: "Immo Web", desc: "Site immobilier : publication de biens, comptes, newsletter et vérification KYC.", stack: ["Next.js", "Auth.js", "shadcn/ui"], url: "https://rosybrown-sandpiper-557720.hostingersite.com", colors: ["#6a5cff", "#ff6b9d"], mock: "site" },
  { id: "dashboard", size: "s2", title: "Dashboard Admin", desc: "Validation des biens, suivi KYC, utilisateurs.", stack: ["React", "Admin"], url: "https://lyrical-bisque-antelope-64.hostingersite.com/", colors: ["#00c9a7", "#2563eb"], mock: "dash" },
  { id: "immoApi", size: "s2", title: "Immo API", desc: "API REST et base MongoDB.", stack: ["NestJS", "Mongoose"], colors: ["#f59e0b", "#ef4444"], mock: "api" },
  { id: "teampoint", size: "s4", title: "Teampoint", desc: "Application de pointage par scan qr avec systeme de template integré.", stack: ["React Native", "Expo"], url: "https://pointage.exemple.com", colors: ["#ec4899", "#8b5cf6"], mock: "badge" },
  { id: "stockMobile", size: "s4", title: "Stock manager mobile", desc: "Gestionnaire de stock mobile, avec base de données locale et systeme de synchronisation.", stack: ["React Native", "Expo", "Drizzle"], url: "https://stock.manager.exemple.com", colors: ["#65a4a7", "#21a4f5"], mock: 'nodes' },
  { id: "stockApi", size: "s2", title: "Stock manager API", desc: "API REST, Auth(JWT), systême de synchronisation client serveur.", stack: ["NestJs", "MongoDB", "Passport"], colors: ["#f4a7b7", "#44a7b7"], mock: "api" },
  { id: "teampointSite", size: "s6", title: "Teampoint site officiel", desc: "Site de presentation teampoint l'application mobile de gestion du personnel", stack: ["Next.js"], colors: ["#aa2a4a", "#c6a7a7"], mock: "site" },
  // { id: "site01", size: "s4", title: "Site 01", desc: "Page web de presentation teampoint application", stack: ["Next.js"], colors: ["#c6a7a7", "#2d49a3"], mock: "nodes" },
  // { id: "site02", size: "s2", title: "Site 02", desc: "Page web de presentation teampoint application", stack: ["Next.js"], colors: ["#2d49a3", "#afa7c6"], mock: "badge" },
];

export const STACK = ["Next.js", "NestJS", "Laravel", "React Native", "MongoDB", "Docker", "GitHub Actions", "TypeScript", "Tailwind", "n8n", "Expo"];

export const data = {
  name: "Bapes Yop Christian",
  email: "christianbapes@gmail.com",
  whatsapp: "681067669"
}
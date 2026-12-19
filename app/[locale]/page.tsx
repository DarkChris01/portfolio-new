
import { useTranslations } from "next-intl";
import Contact from "../components/Contact";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import ProjectCard from "../components/ProjectCard";
import { APPS, data } from "../lib/data";
import { cacheLife } from "next/cache";
import ThemeProvider from "../hooks/use-theme";

export default function Page() {

  const t = useTranslations("Home");

  return (
    <>
      <ThemeProvider>
        <div className="aurora"><i /><i /><i /></div>
        <div className="wrap">
          <Navbar />
          <Hero />

          <div className="sec" id="projets">
            <h2>{t("project")}</h2>
            <p>{t("projectCount", { count: APPS.length })}</p>
          </div>
          <main className="bento">
            {APPS.map((app, i) => <ProjectCard key={app.title} app={app} index={i} />)}
          </main>

          <Contact />
          <footer>© {<CurrentYear />} Mr {data.name.split(" ")[0]}</footer>
        </div>
      </ThemeProvider>
    </>
  );
}



export async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <span>{new Date().getFullYear()}</span>;
}

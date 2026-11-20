
import { Suspense } from "react";
import Contact from "./components/Contact";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import ProjectCard from "./components/ProjectCard";
import { APPS } from "./lib/data";
import { cacheLife } from "next/cache";

export default function Page() {


  return (
    <>
      <div className="aurora"><i /><i /><i /></div>
      <div className="wrap">
        <Navbar />
        <Hero />

        <div className="sec" id="projets">
          <h2>Projets</h2>
          <p>{APPS.length} applications en ligne</p>
        </div>
        <main className="bento">
          {APPS.map((app, i) => <ProjectCard key={app.title} app={app} index={i} />)}
        </main>

        <Contact />
        <Suspense>
          <footer>© {<CurrentYear/>} Mr Yop</footer>
        </Suspense>
      </div>
    </>
  );
}



export async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <span>{new Date().getFullYear()}</span>;
}

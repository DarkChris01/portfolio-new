"use client";

export default function Navbar() {
  const toggleTheme = () => {
    const root = document.documentElement;
    const dark = getComputedStyle(root).colorScheme === "dark";
    root.setAttribute("data-theme", dark ? "light" : "dark");
  };

  return (
    <nav>
      <div className="logo">Mr&nbsp;Yop<span>.</span></div>
      <div className="nl">
        <a href="#projets">Projets</a>
        <a href="#contact">Contact</a>
        <button className="toggle" type="button" onClick={toggleTheme} aria-label="Changer de thème">◐</button>
      </div>
    </nav>
  );
}

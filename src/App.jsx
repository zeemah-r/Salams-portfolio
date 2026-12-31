import { useState } from "react";
import Cover from "./Cover";
import AboutMe from "./AboutMe";
import Projects from "./Projects";
import Skills from "./Skills";
import "./portfolio.css";

export default function App() {
  const [dark, setDark] = useState(false);

  return (
    <main className={dark ? "dark" : ""}>
      <button className="theme-button" onClick={() => setDark(!dark)}>
        {dark ? "Light mode" : "Dark mode"}
      </button>
      <Cover />
      <AboutMe />
      <Projects />
      <Skills />
    </main>
  );
}
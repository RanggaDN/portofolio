import { useEffect, useState } from "react";
import { content } from "./data/content";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem("lang") || "id";
    } catch {
      return "id";
    }
  });
  const [dark, setDark] = useState(() =>
    document.documentElement.classList.contains("dark"),
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {}
  }, [dark]);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("lang", lang);
    } catch {}
  }, [lang]);

  const t = content[lang];

  return (
    <>
      <Navbar
        t={t}
        lang={lang}
        onToggleLang={() => setLang(lang === "id" ? "en" : "id")}
        dark={dark}
        onToggleTheme={() => setDark(!dark)}
      />
      <main>
        <Hero t={t} email={content.email} />
        <About t={t} />
        <Skills t={t} dark={dark} />
        <Projects t={t} />
        <Contact t={t} email={content.email} linkedin={content.linkedin} />
      </main>
      <footer className="border-t border-border py-8 text-center text-sm text-muted">
        {t.footer}
      </footer>
    </>
  );
}

import { useEffect, useState } from "react";
import "./index.css";
import { celebrateAnniversary, isAnniversary } from "./lib/anniversary";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Timetable from "./components/Timetable";
import Highlights from "./components/Highlights";
import Staff from "./components/Staff";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import ScrollVolleyball from "./components/ScrollVolleyball";
import CustomCursor from "./components/CustomCursor";
import HideoutWelcome from "./components/HideoutWelcome";
import CumbriaLeague2027 from "./components/CumbriaLeague2027";
import TheKit from "./components/TheKit";

export default function App() {
  const [customCursorEnabled, setCustomCursorEnabled] = useState(() => localStorage.getItem("ww-custom-cursor-v2") === "on");
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    const stored = localStorage.getItem("ww-theme");
    if (stored === "light" || stored === "dark") return stored;
    return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  });
  useEffect(() => {
    localStorage.setItem("ww-custom-cursor-v2", customCursorEnabled ? "on" : "off");
  }, [customCursorEnabled]);
  useEffect(() => {
    if (window.location.pathname === "/") {
      window.history.replaceState({}, "", `/home${window.location.search}${window.location.hash}`);
    }
  }, []);
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("ww-theme", theme);
  }, [theme]);
  useEffect(() => {
    const demoRequested = new URLSearchParams(window.location.search).get("anniversary-demo") === "1";
    if (!demoRequested && !isAnniversary()) return;
    return celebrateAnniversary({ force: demoRequested });
  }, []);
  const toggleTheme = () => setTheme(t => t === "dark" ? "light" : "dark");
  const currentPath = window.location.pathname.toLowerCase().replace(/\/+$/, "");
  const isLeaguePage = currentPath === "/cumbria-league-2027";
  const isKitPage = currentPath === "/the-kit";
  useEffect(() => {
    if (isLeaguePage || isKitPage) {
      if (isKitPage) {
        document.title = "The Kit | Whitehaven Waves Volleyball Club";
        const description = "Explore the Whitehaven Waves volleyball club jersey in an interactive particle display.";
        let meta = document.querySelector('meta[name="description"]');
        if (!meta) { meta = document.createElement("meta"); meta.setAttribute("name", "description"); document.head.appendChild(meta); }
        meta.setAttribute("content", description);
        let canonical = document.querySelector('link[rel="canonical"]');
        if (!canonical) { canonical = document.createElement("link"); canonical.setAttribute("rel", "canonical"); document.head.appendChild(canonical); }
        canonical.setAttribute("href", "https://whitehavenwaves.co.uk/The-Kit");
        return;
      }
      document.title = "Cumbrian Recreational Volleyball League 2027 | Whitehaven Waves";
      const description = "Whitehaven Waves is proud to take part in the Cumbrian Recreational Volleyball League 2027. View league information, teams, venues and fixtures.";
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute("name", "description");
        document.head.appendChild(meta);
      }
      meta.setAttribute("content", description);
      let canonical = document.querySelector('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement("link");
        canonical.setAttribute("rel", "canonical");
        document.head.appendChild(canonical);
      }
      canonical.setAttribute("href", "https://whitehavenwaves.co.uk/Cumbria-League-2027");
    }
  }, [isLeaguePage, isKitPage]);
  return <><HideoutWelcome /><Nav theme={theme} toggleTheme={toggleTheme} customCursorEnabled={customCursorEnabled} toggleCustomCursor={() => setCustomCursorEnabled(enabled => !enabled)} /><main>{isLeaguePage ? <CumbriaLeague2027 /> : isKitPage ? <TheKit /> : <><Hero /><About /><Timetable /><Highlights /><Staff /><Contact /></>}</main><Footer /><BackToTop /><ScrollVolleyball /><CustomCursor enabled={customCursorEnabled} /></>;
}

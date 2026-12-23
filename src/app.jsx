import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import { useEffect, useRef, useState } from "react";
import { subjects } from "./tools";
import Home from "./home";
import Bandit from "./bandit";
import Box from "./schuettelbox";
import Editor from "./silbenfarben";
import Planner from "./buchstabengeburtstag";

const page = document.body.dataset.page;
const current =
  page === "bandit"
    ? new URLSearchParams(location.search).get("fach") === "mathe"
      ? "mathe"
      : "silben"
    : page;
const Page = {
  home: Home,
  bandit: Bandit,
  schuettelbox: Box,
  silbenfarben: Editor,
  buchstabengeburtstag: Planner,
}[page];

function Navigation() {
  const [open, setOpen] = useState(null);
  const nav = useRef(null);
  useEffect(() => {
    const close = (e) => {
      if (!nav.current.contains(e.target)) setOpen(null);
    };
    document.addEventListener("pointerdown", close);
    window.addEventListener("pageshow", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      window.removeEventListener("pageshow", close);
    };
  }, []);
  function keys(e, id) {
    const group = e.currentTarget;
    if (e.key === "Escape") {
      setOpen(null);
      group.querySelector("button").focus();
      return;
    }
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    flushSync(() => setOpen(id));
    const links = [...group.querySelectorAll("a")];
    const i = links.indexOf(e.target);
    const last = links.length - 1;
    links[
      e.key === "Home"
        ? 0
        : e.key === "End"
          ? last
          : e.key === "ArrowDown"
            ? (i + 1) % links.length
            : i <= 0
              ? last
              : i - 1
    ].focus();
  }
  return (
    <nav
      className="game-nav"
      ref={nav}
      aria-label="Lernwerkzeuge"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(null);
      }}
    >
      {subjects.map(({ id, name, tools }) => (
        <div key={id} className="nav-group" onKeyDown={(e) => keys(e, id)}>
          <button
            className="nav-trigger"
            aria-expanded={open === id}
            aria-controls={"nav-" + id}
            data-current={tools.some((t) => t.id === current)}
            onClick={() => setOpen(open === id ? null : id)}
          >
            {name}
            <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
              <path
                d="m4 6 4 4 4-4"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
              />
            </svg>
          </button>
          <div className="nav-submenu" id={"nav-" + id} hidden={open !== id}>
            {tools.map((t) => (
              <a
                key={t.id}
                href={t.href}
                aria-current={current === t.id ? "page" : undefined}
              >
                {t.name}
              </a>
            ))}
          </div>
        </div>
      ))}
    </nav>
  );
}
function Header({ onAction }) {
  const help = page === "schuettelbox";
  return (
    <header className="site-header">
      <a
        className="brand"
        href="index.html"
        aria-label="Papierstrolch Startseite"
      >
        <img className="brand-mark" src="assets/shared/profilbild.png" alt="" />
        <span>
          Papierstrolch<span className="brand-dot">.</span>
        </span>
      </a>
      {page === "home" ? (
        <span className="tagline">Lernspiele für die Grundschule</span>
      ) : (
        <>
          <Navigation />
          <button
            onClick={onAction}
            className="action"
            id={help ? "help-open" : "settings-open"}
          >
            {help ? "So geht's" : "Einstellungen"}
          </button>
        </>
      )}
    </header>
  );
}
function App() {
  const dialog = useRef(null);
  return (
    <div className={"page-shell " + (Page === Planner ? "planner-shell" : "")}>
      <Header
        onAction={
          Page === Editor ? () => dialog.current.showModal() : undefined
        }
      />
      <Page dialog={dialog} />
      <footer className="site-footer">
        <span>
          {Page === Planner
            ? "Namen und Termine bleiben in diesem Browser auf deinem Gerät."
            : "Ohne Anmeldung. Auch offline nutzbar."}
        </span>
        <span>
          Grundschrift von Christian Urff,{" "}
          <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>
        </span>
      </footer>
    </div>
  );
}
// The offline entry points load the game controllers immediately after this script.
flushSync(() => createRoot(document.getElementById("root")).render(<App />));

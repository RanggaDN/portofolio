export default function Navbar({ t, lang, onToggleLang, dark, onToggleTheme }) {
  const links = [
    ["about", t.nav.about],
    ["skills", t.nav.skills],
    ["projects", t.nav.projects],
    ["contact", t.nav.contact],
  ];

  const btn =
    "rounded-lg border border-border px-3 py-1.5 text-sm font-medium transition hover:border-accent hover:text-accent";

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-page/90 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
        <a
          href="#top"
          aria-label="Rangga Driya Nugraha"
          className="inline-flex shrink-0 items-center"
        >
          <img
            src="/logo.png"
            alt=""
            aria-hidden="true"
            className="h-8 w-16 object-contain"
          />
        </a>

        <ul className="hidden items-center gap-6 text-sm font-medium sm:flex">
          {links.map(([id, label]) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="text-muted transition hover:text-accent"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={onToggleLang}
            className={btn}
            aria-label="Ganti bahasa / Switch language"
          >
            {lang === "id" ? "ID" : "EN"}
          </button>
          <button
            onClick={onToggleTheme}
            role="switch"
            aria-checked={dark}
            aria-label="Ganti tema / Toggle theme"
            className="relative h-9 w-[4.25rem] shrink-0 rounded-full border border-border bg-page transition-colors hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <span
              aria-hidden="true"
              className="absolute left-2 top-1/2 z-0 -translate-y-1/2 opacity-70"
            >
              ☀️
            </span>
            <span
              aria-hidden="true"
              className="absolute right-2 top-1/2 z-0 -translate-y-1/2 opacity-70"
            >
              🌙
            </span>
            <span
              aria-hidden="true"
              className={`absolute left-1 top-1 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-accent shadow-sm transition-transform duration-300 ease-in-out motion-reduce:transition-none ${
                dark ? "translate-x-8" : "translate-x-0"
              }`}
            >
              <span
                className={`absolute transition-all duration-300 ease-in-out motion-reduce:transition-none ${
                  dark
                    ? "rotate-180 scale-0 opacity-0"
                    : "rotate-0 scale-100 opacity-100"
                }`}
              >
                ☀️
              </span>
              <span
                className={`absolute transition-all duration-300 ease-in-out motion-reduce:transition-none ${
                  dark
                    ? "rotate-0 scale-100 opacity-100"
                    : "-rotate-180 scale-0 opacity-0"
                }`}
              >
                🌙
              </span>
            </span>
          </button>
        </div>
      </nav>

      {/* Menu untuk layar HP */}
      <ul className="mx-auto flex max-w-7xl items-center justify-between gap-1 overflow-x-auto px-5 pb-2 text-sm font-medium sm:hidden">
        {links.map(([id, label]) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className="block rounded-full px-3 py-1 text-muted transition hover:bg-lavender-mist hover:text-accent"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </header>
  );
}

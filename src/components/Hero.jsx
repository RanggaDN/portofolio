import { useState } from "react";

export default function Hero({ t, email }) {
  const [photoFailed, setPhotoFailed] = useState(false);
  const h = t.hero;

  return (
    <section id="top" className="relative overflow-hidden">
      {/* Latar lembut */}
      <div className="pointer-events-none absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-accent/15 blur-3xl" />
      <div className="pointer-events-none absolute left-1/4 top-16 h-40 w-40 rounded-full bg-baby-blue/60 blur-3xl" />
      <div className="pointer-events-none absolute right-1/4 top-24 h-36 w-36 rounded-full bg-lavender-mist/60 blur-3xl" />

      <div className="relative mx-auto flex max-w-7xl flex-col-reverse items-center gap-12 px-5 py-14 sm:py-24 md:flex-row md:justify-between">
        <div className="fade-up text-center md:text-left">
          <p className="mt-5 text-sm font-medium text-accent">{h.greeting}</p>
          <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            {h.name}
          </h1>
          <p className="mt-3 text-lg text-muted">{h.major}</p>
          <p className="mt-1 font-semibold text-accent">{h.tagline}</p>

          <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
            <a
              href={`mailto:${email}`}
              className="rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground shadow-lg shadow-accent/20 transition hover:-translate-y-0.5 hover:bg-accent-hover"
            >
              {h.cta}
            </a>
            <a
              href="#about"
              className="rounded-xl border border-border px-5 py-2.5 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-accent hover:text-accent"
            >
              {h.cta2}
            </a>
          </div>
        </div>

        {/* Foto dalam bentuk blob + stiker melayang */}
        <div
          className="fade-up relative shrink-0"
          style={{ animationDelay: "0.15s" }}
        >
          <div
            className="blob-ring absolute -inset-3 bg-accent/30"
            aria-hidden="true"
          />
          <div className="blob relative h-[17.5rem] w-64 overflow-hidden border-4 border-accent bg-lavender-mist sm:h-[22rem] sm:w-80">
            {photoFailed ? (
              <div className="flex h-full w-full items-center justify-center text-6xl font-extrabold text-accent">
                RDN
              </div>
            ) : (
              <img
                src="/foto.jpg"
                alt={h.name}
                onError={() => setPhotoFailed(true)}
                className="h-full w-full object-cover object-top"
              />
            )}
          </div>

          <span className="float-chip absolute -left-4 top-6 rounded-xl border border-border bg-baby-blue px-3 py-1.5 text-sm font-bold text-baby-blue-ink shadow-sm">
            {"</>"}
          </span>
          <span
            className="float-chip absolute -right-3 bottom-8 rounded-xl border border-border bg-lavender-mist px-3 py-1.5 text-sm font-bold text-lavender-ink shadow-sm"
            style={{ animationDelay: "-2s" }}
          >
            AI ✦
          </span>
        </div>
      </div>
    </section>
  );
}

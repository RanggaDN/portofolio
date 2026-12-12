import { useRef, useState } from "react";

/* Carousel foto: 1-3 gambar, bisa digeser kiri/kanan (swipe di HP, panah di desktop) */
function PhotoCarousel({ images, alt, prevLabel, nextLabel }) {
  const trackRef = useRef(null);
  const [index, setIndex] = useState(0);
  const photos = images.slice(0, 3);
  const many = photos.length > 1;

  const onScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    setIndex(Math.round(el.scrollLeft / el.clientWidth));
  };

  const go = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth, behavior: "smooth" });
  };

  const arrow =
    "absolute top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-surface/90 text-ink shadow-sm backdrop-blur transition hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-accent";

  return (
    <div className="group relative overflow-hidden rounded-xl border border-border bg-lavender-mist">
      <div
        ref={trackRef}
        onScroll={onScroll}
        className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto scroll-smooth"
      >
        {photos.map((src, i) => (
          <img
            key={src}
            src={src}
            alt={`${alt} (${i + 1}/${photos.length})`}
            loading="lazy"
            className="aspect-[16/10] w-full shrink-0 snap-center object-cover"
          />
        ))}
      </div>

      {many && (
        <>
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label={prevLabel}
            disabled={index === 0}
            className={`${arrow} left-2 disabled:pointer-events-none disabled:opacity-0`}
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label={nextLabel}
            disabled={index === photos.length - 1}
            className={`${arrow} right-2 disabled:pointer-events-none disabled:opacity-0`}
          >
            ›
          </button>

          <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full bg-surface/80 px-2 py-1 backdrop-blur">
            {photos.map((_, i) => (
              <span
                key={i}
                aria-hidden="true"
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? "w-4 bg-accent" : "w-1.5 bg-border"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function Projects({ t }) {
  const p = t.projects;

  return (
    <section id="projects" className="bg-surface">
      <div className="mx-auto max-w-7xl px-5 py-16">
        <h2 className="mb-8 text-3xl font-extrabold">
          <span className="text-accent">{p.title}</span>
        </h2>

        <div className="grid gap-5 md:grid-cols-2">
          {p.items.map((project, n) => (
            <article
              key={project.title}
              className="flex flex-col rounded-2xl border border-border bg-page p-4 transition hover:-translate-y-1 hover:border-accent/60 sm:p-5"
            >
              {project.images?.length > 0 && (
                <PhotoCarousel
                  images={project.images}
                  alt={project.title}
                  prevLabel={p.prevLabel}
                  nextLabel={p.nextLabel}
                />
              )}

              <h3 className="mt-4 text-lg font-bold">{project.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">
                {project.description}
              </p>

              <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-5">
                <ul className="flex flex-wrap gap-2">
                  {project.tags.map((tag, index) => (
                    <li
                      key={tag}
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        (index + n) % 2 === 0
                          ? "bg-baby-blue text-baby-blue-ink"
                          : "bg-lavender-mist text-lavender-ink"
                      }`}
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground transition hover:-translate-y-0.5 hover:bg-accent-hover"
                  >
                    {p.viewLabel}
                    <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

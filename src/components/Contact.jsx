export default function Contact({ t, email, linkedin }) {
  return (
    <section id="contact" className="mx-auto max-w-7xl px-5 py-16">
      <div className="rounded-3xl border border-border bg-surface p-8 text-center sm:p-12">
        <h2 className="text-3xl font-extrabold">
          <span className="text-accent">
            {t.contact.title}
          </span>
        </h2>
        <p className="mx-auto mt-3 max-w-2xl leading-relaxed text-muted">
          {t.contact.description}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a
            href={`mailto:${email}`}
            className="rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground transition hover:-translate-y-0.5 hover:bg-accent-hover"
          >
            {t.contact.emailLabel}
          </a>
          <a
            href={linkedin}
            target="_blank"
            rel="noreferrer"
            className="rounded-xl border border-border px-5 py-2.5 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-accent hover:text-accent"
          >
            {t.contact.linkedinLabel}
          </a>
        </div>
      </div>
    </section>
  );
}

function Card({ children }) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-5 transition hover:border-accent/60">
      {children}
    </div>
  );
}

function Heading({ children }) {
  return <h3 className="mb-4 text-xl font-bold">{children}</h3>;
}

export default function About({ t }) {
  const a = t.about;

  return (
    <section id="about" className="mx-auto max-w-7xl px-5 py-16">
      <h2 className="mb-6 text-3xl font-extrabold">
        <span className="text-accent">
          {a.title}
        </span>
      </h2>
      <p className="max-w-3xl leading-relaxed text-muted">
        {a.summary}
      </p>

      <div className="mt-12 grid gap-10 md:grid-cols-2">
        <div>
          <Heading>{a.educationTitle}</Heading>
          <div className="space-y-4">
            {a.education.map((e) => (
              <Card key={e.title}>
                <p className="font-semibold">{e.title}</p>
                <p className="text-sm text-muted">
                  {e.place}
                </p>
                <p className="mt-1 text-sm text-accent">
                  {e.period} · {e.note}
                </p>
              </Card>
            ))}
          </div>

          <div className="mt-10">
            <Heading>{a.orgTitle}</Heading>
            <div className="space-y-3">
              {a.org.map((o) => (
                <Card key={o.role + o.period}>
                  <p className="font-semibold">{o.role}</p>
                  <p className="text-sm text-muted">
                    {o.place}
                  </p>
                  <p className="mt-1 text-sm text-accent">
                    {o.period}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </div>

        <div>
          <Heading>{a.experienceTitle}</Heading>
          <div className="space-y-4">
            {a.experience.map((x) => (
              <Card key={x.role}>
                <p className="font-semibold">{x.role}</p>
                <p className="text-sm text-muted">
                  {x.place}
                </p>
                <p className="mt-1 text-sm text-accent">
                  {x.period}
                </p>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted">
                  {x.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SkillItem({ skill, dark }) {
  return (
    <li className="flex min-w-0 items-center gap-3 rounded-xl border border-border bg-page px-3 py-3 transition hover:border-accent/60">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-surface">
        <img
          src={dark && skill.logoUrlDark ? skill.logoUrlDark : skill.logoUrl}
          alt=""
          aria-hidden="true"
          className="h-6 w-6 object-contain"
          loading="lazy"
        />
      </span>
      <span className="text-sm font-medium leading-snug text-ink">
        {skill.name}
      </span>
    </li>
  );
}

export default function Skills({ t, dark }) {
  return (
    <section id="skills" className="mx-auto max-w-7xl px-5 py-16">
      <h2 className="mb-8 text-3xl font-extrabold">
        <span className="text-accent">
          {t.skills.title}
        </span>
      </h2>
      <div className="space-y-5">
        {t.skills.groups.map((group) => (
          <article
            key={group.title}
            className="rounded-2xl border border-border bg-surface p-5 sm:p-6"
          >
            <h3 className="mb-5 text-lg font-bold sm:text-xl">{group.title}</h3>
            <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((skill) => (
                <SkillItem key={skill.name} skill={skill} dark={dark} />
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

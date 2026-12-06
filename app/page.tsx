import { site, type Entry, type Project } from "@/content/site";

function External({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

function ProjectRow({ project }: { project: Project }) {
  return (
    <li className="row">
      <article>
        <header className="row-head">
          <h3>{project.title}</h3>
          <p className="date">
            {project.date}
            {project.status && <span className="status">{project.status}</span>}
          </p>
        </header>
        {project.context && <p className="context">{project.context}</p>}
        {project.description.map((p) => (
          <p key={p}>{p}</p>
        ))}
        {project.result && <p className="result">{project.result}</p>}
        <p className="meta">
          {project.stack.join(" · ")}
          {project.repo && (
            <>
              {" · "}
              <External href={project.repo}>Code</External>
            </>
          )}
        </p>
      </article>
    </li>
  );
}

function EntryRow({ entry }: { entry: Entry }) {
  return (
    <li className="row">
      <header className="row-head">
        <h3>
          {entry.title}, <span className="org">{entry.org}</span>
        </h3>
        <p className="date">{entry.date}</p>
      </header>
      <p>{entry.detail}</p>
    </li>
  );
}

export default function Home() {
  const f = site.featured;

  return (
    <div className="page">
      <header className="intro">
        <h1>{site.name}</h1>
        <p className="role">{site.role}</p>
        <p className="bio">{site.bio}</p>
        <ul className="links" aria-label="Contact">
          <li>{site.location}</li>
          {site.links.map((l) => (
            <li key={l.href}>
              {l.href.startsWith("mailto:") ? (
                <a href={l.href}>{l.label}</a>
              ) : (
                <External href={l.href}>{l.label}</External>
              )}
            </li>
          ))}
        </ul>
      </header>

      <main>
        <section aria-labelledby="featured-heading" className="section">
          <h2 id="featured-heading" className="label">
            Featured project
          </h2>
          <article className="featured">
            <header>
              <h3>{f.title}</h3>
              <p className="date">{f.date}</p>
            </header>
            {f.description.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <dl className="metrics">
              {f.metrics.map((m) => (
                <div key={m.label}>
                  <dt>{m.label}</dt>
                  <dd>{m.value}</dd>
                </div>
              ))}
            </dl>
            <p className="meta">
              {f.stack.join(" · ")} · <External href={f.repo}>Code on GitHub</External>
            </p>
          </article>
        </section>

        <section aria-labelledby="work-heading" className="section">
          <h2 id="work-heading" className="label">
            Selected work
          </h2>
          <ul className="rows">
            {site.projects.map((p) => (
              <ProjectRow key={p.title} project={p} />
            ))}
          </ul>
        </section>

        <section aria-labelledby="experience-heading" className="section">
          <h2 id="experience-heading" className="label">
            Experience
          </h2>
          <ul className="rows">
            {site.experience.map((e) => (
              <EntryRow key={e.title} entry={e} />
            ))}
          </ul>
        </section>

        <section aria-labelledby="education-heading" className="section">
          <h2 id="education-heading" className="label">
            Education
          </h2>
          <ul className="rows">
            {site.education.map((e) => (
              <EntryRow key={e.title} entry={e} />
            ))}
          </ul>
        </section>
      </main>

      <footer className="footer">
        <p>
          © {new Date().getFullYear()} {site.name} · {site.location}
        </p>
      </footer>
    </div>
  );
}

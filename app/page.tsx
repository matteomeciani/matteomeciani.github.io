import { existsSync } from "node:fs";
import { join } from "node:path";
import { Expandable } from "@/components/Expandable";
import { ThemeToggle } from "@/components/ThemeToggle";
import manifest from "@/content/images.json";
import { site, type Entry, type Project, type ProjectImage } from "@/content/site";

type ImageMeta = { width: number; height: number; widths: number[] };

// Written by scripts/images.mjs, which runs before dev and build.
const images: Record<string, ImageMeta> = manifest;

const SIZES = "(min-width: 840px) 794px, calc(100vw - 2.5rem)";
const SIZES_PAIR = "(min-width: 840px) 389px, (min-width: 640px) 45vw, calc(100vw - 2.5rem)";

function External({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

// Renders **text** as <strong>.
function rich(text: string) {
  return text.split(/\*\*(.+?)\*\*/).map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));
}

function Figure({ image, sizes }: { image: ProjectImage; sizes: string }) {
  const meta = images[image.src];
  const base = image.src.replace(/\.[^.]+$/, "");
  const srcSet = (ext: string) => meta.widths.map((w) => `/images/${base}-${w}.${ext} ${w}w`).join(", ");

  const vector = image.src.endsWith(".svg");

  return (
    <figure className="figure">
      <picture>
        {!vector && <source type="image/avif" srcSet={srcSet("avif")} sizes={sizes} />}
        <img
          src={vector ? `/images/${image.src}` : `/images/${base}-${meta.widths.at(-1)}.webp`}
          srcSet={vector ? undefined : srcSet("webp")}
          sizes={vector ? undefined : sizes}
          width={meta.width}
          height={meta.height}
          alt={image.alt}
          loading="lazy"
          decoding="async"
        />
      </picture>
      {(image.caption || image.credit) && (
        <figcaption>
          {image.caption}
          {image.caption && image.credit && " "}
          {image.credit && (
            <>
              Image: <External href={image.credit.href}>{image.credit.label}</External>
            </>
          )}
        </figcaption>
      )}
    </figure>
  );
}

function ProjectRow({ project }: { project: Project }) {
  return (
    <li className="row">
      <Expandable
        id={project.id}
        className="project"
        summary={
          <>
            <span className="row-head">
              <span className="title">{project.title}</span>
              <span className="date">
                {project.date}
                {project.status && <span className="status">{project.status}</span>}
              </span>
            </span>
            <span className="summary-line">
              <span>{project.summary}</span>
              <span className="toggle" aria-hidden="true" />
            </span>
          </>
        }
      >
        <div className="details">
          {project.images && (
            <div className="figures">
              {project.images.map((image, _, all) => (
                <Figure key={image.src} image={image} sizes={all.length > 1 ? SIZES_PAIR : SIZES} />
              ))}
            </div>
          )}
          {project.context && <p className="context">{project.context}</p>}
          {project.description.map((p) => (
            <p key={p}>{rich(p)}</p>
          ))}
          {project.metrics && (
            <div className="metrics-block">
              <dl className="metrics">
                {project.metrics.map((m) => (
                  <div key={m.label}>
                    <dt>{m.label}</dt>
                    <dd>{m.value}</dd>
                  </div>
                ))}
              </dl>
              {project.metricsNote && <p className="metrics-note">{project.metricsNote}</p>}
            </div>
          )}
          <p className="meta">
            {project.stack.join(" · ")}
            {project.repo && (
              <>
                {" · "}
                <External href={project.repo}>Code on GitHub</External>
              </>
            )}
          </p>
        </div>
      </Expandable>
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

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: `${site.url}/`,
  description: site.bio,
  email: site.links.find((l) => l.href.startsWith("mailto:"))?.href,
  affiliation: { "@type": "CollegeOrUniversity", name: "ETH Zürich" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Politecnico di Milano" },
  sameAs: site.links.filter((l) => l.href.startsWith("https://")).map((l) => l.href),
};

export default function Home() {
  // The CV link appears only once public/<site.cv> exists at build time.
  const hasCv = existsSync(join(process.cwd(), "public", site.cv));

  return (
    <div className="page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <header className="intro">
        <div className="name-row">
          <h1>{site.name}</h1>
          <ThemeToggle />
        </div>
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
          {hasCv && (
            <li>
              <a href={`/${site.cv}`}>CV (PDF)</a>
            </li>
          )}
        </ul>
      </header>

      <main>
        <section aria-labelledby="work-heading" className="section">
          <h2 id="work-heading" className="label">
            Projects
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

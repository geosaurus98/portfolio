import { projects } from "@/data/projects";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import StateDiagram from "@/components/StateDiagram";

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  if (!project) return {};
  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  if (!project) notFound();

  const { detail } = project;

  return (
    <main className="min-h-screen pt-14">
      <div className="max-w-3xl mx-auto px-6 py-16">

        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-xs text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors mb-12 group"
        >
          <span className="group-hover:-translate-x-0.5 transition-transform">←</span>
          All Projects
        </Link>

        {/* Header */}
        <div className="mb-12 fade-up fade-delay-0">

          {project.subtitle && (
            <p className="text-xs text-[var(--accent)] mb-3">{project.subtitle}</p>
          )}

          <h1 className="text-4xl font-bold text-[var(--text)] mb-6 leading-tight">
            {project.title}
          </h1>

          <div className="flex flex-wrap gap-1.5 mb-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-2 py-1 bg-[var(--tag-bg)] text-[var(--text-2)] rounded"
              >
                {tag}
              </span>
            ))}
          </div>

          {(project.demo || project.github) && (
            <div className="flex flex-wrap gap-3">
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-white bg-[var(--accent-strong)] hover:bg-[var(--accent-dim)] transition-colors px-3 py-2 rounded"
                >
                  Try it live ↗
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs text-[var(--text-muted)] hover:text-[var(--text-body)] transition-colors border border-[var(--border)] hover:border-[var(--accent-40)] px-3 py-2 rounded"
                >
                  <GitHubIcon />
                  View on GitHub
                </a>
              )}
            </div>
          )}
        </div>

        {!detail ? (
          <p className="text-[var(--text-muted)] text-sm">
            Detailed write-up coming soon.
          </p>
        ) : (
          <div className="space-y-14">

            <section className="fade-up fade-delay-1">
              <SectionHeader label="Overview" />
              <p className="text-[var(--text-2)] leading-relaxed">{detail.overview}</p>
            </section>

            {detail.images && detail.images.length > 0 && (
              <section className="fade-up fade-delay-3">
                <SectionHeader label="Photos & figures" />
                <div className="space-y-6">
                  {detail.images.map((img) => (
                    <figure key={img.src}>
                      <a href={img.src} target="_blank" rel="noopener noreferrer" className="block">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={img.src}
                          alt={img.alt}
                          loading="lazy"
                          className="w-full h-auto max-h-[75vh] object-contain rounded-lg border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent-40)] transition-colors"
                        />
                      </a>
                      {img.caption && (
                        <figcaption className="text-xs text-[var(--text-muted)] mt-2 text-center">
                          {img.caption}
                        </figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              </section>
            )}

            {detail.contribution && (
              <section className="fade-up fade-delay-2">
                <SectionHeader label="My Contribution" />
                <p className="text-[var(--text-2)] leading-relaxed">{detail.contribution}</p>
              </section>
            )}

            <section className="fade-up fade-delay-2">
              <SectionHeader label="Highlights" />
              <ul className="space-y-3">
                {detail.highlights.map((point, i) => (
                  <li key={i} className="flex gap-3 text-[var(--text-2)]">
                    <span className="text-[var(--accent)] shrink-0 mt-0.5">›</span>
                    {point}
                  </li>
                ))}
              </ul>
            </section>

            {detail.metrics && detail.metrics.length > 0 && (
              <section className="fade-up fade-delay-3">
                <SectionHeader label="At a Glance" />
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {detail.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="border border-[var(--border)] bg-[var(--surface)] rounded-lg p-4 text-center flex flex-col justify-center"
                    >
                      <p className="text-base sm:text-lg font-bold leading-snug text-[var(--accent)] mb-1 [text-wrap:balance]">{m.value}</p>
                      <p className="text-xs text-[var(--text-muted)] uppercase tracking-wider">{m.label}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {detail.softwareArchitecture && (
              <section className="fade-up fade-delay-3">
                <SectionHeader label="Software Architecture" />
                <p className="text-[var(--text-2)] leading-relaxed mb-5">
                  {detail.softwareArchitecture.description}
                </p>
                <a
                  href={detail.softwareArchitecture.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={detail.softwareArchitecture.src}
                    alt={detail.softwareArchitecture.alt}
                    loading="lazy"
                    className="w-full h-auto rounded-lg border border-[var(--border)] hover:border-[var(--accent-40)] transition-colors"
                  />
                </a>
              </section>
            )}

            {detail.diagram && (
              <section className="fade-up fade-delay-3">
                <SectionHeader label="State Machine" />
                <StateDiagram data={detail.diagram} />
              </section>
            )}

            {detail.youtubeVideos && detail.youtubeVideos.length > 0 && (
              <section className="fade-up fade-delay-3">
                <SectionHeader label="Competition Footage" />
                {detail.youtubePlaylist && (
                  <a
                    href={detail.youtubePlaylist}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mb-5 text-sm text-[var(--accent)] hover:underline"
                  >
                    Watch the full playlist on YouTube ↗
                  </a>
                )}
                <div className="grid gap-6 sm:grid-cols-2">
                  {detail.youtubeVideos.map(({ id, title }) => (
                    <figure key={id}>
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${id}`}
                        title={title}
                        loading="lazy"
                        allow="fullscreen; picture-in-picture"
                        allowFullScreen
                        className="aspect-video w-full rounded-lg border border-[var(--border)] bg-[var(--surface)]"
                      />
                      <figcaption className="mt-2 text-sm">
                        <a
                          href={`https://www.youtube.com/watch?v=${id}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[var(--accent)] hover:underline"
                        >
                          {title} ↗
                        </a>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            )}

            {detail.video && (
              <section className="fade-up fade-delay-3">
                <SectionHeader label="Video" />
                <div className="rounded-lg overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
                  <video
                    src={detail.video.src}
                    controls
                    preload="metadata"
                    className="w-full"
                    style={{ display: "block" }}
                  />
                </div>
                {detail.video.caption && (
                  <p className="text-xs text-[var(--text-muted)] mt-2 text-center">
                    {detail.video.caption}
                  </p>
                )}
              </section>
            )}

            <section className="fade-up fade-delay-5">
              <SectionHeader label="Challenge & Outcome" />
              <div className="space-y-6">
                <div className="border-l-2 border-[var(--accent-40)] pl-5">
                  <p className="text-xs text-[var(--text-muted)] uppercase tracking-wider mb-2">
                    The Challenge
                  </p>
                  <p className="text-[var(--text-2)] leading-relaxed">{detail.challenge}</p>
                </div>
                <div className="border-l-2 border-[var(--accent)] pl-5">
                  <p className="text-xs text-[var(--accent)] uppercase tracking-wider mb-2">
                    The Outcome
                  </p>
                  <p className="text-[var(--text-2)] leading-relaxed">{detail.outcome}</p>
                </div>
              </div>
            </section>

          </div>
        )}

        <div className="mt-20 pt-8 border-t border-[var(--border)]">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors group"
          >
            <span className="group-hover:-translate-x-0.5 transition-transform">←</span>
            Back to all projects
          </Link>
        </div>

      </div>
    </main>
  );
}

function SectionHeader({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <span className="text-xs text-[var(--accent)] uppercase tracking-wider">{label}</span>
      <div className="flex-1 h-px bg-[var(--border)]" />
    </div>
  );
}

function GitHubIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

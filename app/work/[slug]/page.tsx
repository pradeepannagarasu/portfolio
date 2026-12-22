import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Workflow from "@/components/Workflow";
import { getProject, projects } from "@/lib/projects";
import { publicRecord, webloomClients } from "@/lib/content";

type PageProps = {
  params: { slug: string };
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const project = getProject(params.slug);
  if (!project) {
    return { title: "Project" };
  }

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: `${project.title} | Pradeepan Nagarasu`,
      description: project.summary,
      images: project.image ? [project.image] : ["/founder.jpeg"],
    },
  };
}

export default function ProjectPage({ params }: PageProps) {
  const project = getProject(params.slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <Navigation />
      <main id="content" className="pt-28">
        <article className="wrap section">
          <Link href="/#work" className="text-sm text-[var(--lime)]">
            Back to work
          </Link>
          <p className="kicker mt-8">{project.category}</p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <h1 className="display text-5xl sm:text-6xl">{project.title}</h1>
            <span className="status">{project.status}</span>
          </div>
          <p className="lede mt-5 max-w-3xl text-lg">{project.summary}</p>
          <p className="mt-4 text-sm text-[var(--muted)]">Role: {project.role}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                {link.label}
              </a>
            ))}
          </div>

          {project.image ? (
            <div className="shot mt-10">
              <Image
                src={project.image}
                alt={project.imageAlt || project.title}
                width={1440}
                height={900}
                className="h-auto w-full object-cover"
              />
            </div>
          ) : null}

          <section className="mt-14">
            <h2 className="text-2xl font-semibold">Workflow</h2>
            <div className="mt-5">
              <Workflow steps={project.workflow} />
            </div>
          </section>

          {project.comparison ? (
            <section className="mt-14 grid gap-5 md:grid-cols-2">
              <div className="panel p-6">
                <h2 className="text-xl font-semibold">Ordinary document storage</h2>
                <ul className="mt-4 space-y-2 text-sm text-[var(--muted)]">
                  {project.comparison.ordinary.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="panel p-6">
                <h2 className="text-xl font-semibold">Emergency-first information access</h2>
                <ul className="mt-4 space-y-2 text-sm text-[var(--muted)]">
                  {project.comparison.emergency.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </section>
          ) : null}

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            <section className="panel p-6">
              <h2 className="text-xl font-semibold">Problem</h2>
              <p className="lede mt-3">{project.problem}</p>
            </section>
            <section className="panel p-6">
              <h2 className="text-xl font-semibold">Why I built it</h2>
              <p className="lede mt-3">{project.why}</p>
            </section>
          </div>

          <section className="mt-10">
            <h2 className="text-2xl font-semibold">How the system works</h2>
            <ul className="mt-4 space-y-2 text-[var(--muted)]">
              {project.howItWorks.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <section className="panel p-6">
              <h2 className="text-xl font-semibold">Responsibilities</h2>
              <ul className="mt-3 space-y-2 text-sm text-[var(--muted)]">
                {project.responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
            <section className="panel p-6">
              <h2 className="text-xl font-semibold">Architecture</h2>
              <ul className="mt-3 space-y-2 text-sm text-[var(--muted)]">
                {project.architecture.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
            <section className="panel p-6">
              <h2 className="text-xl font-semibold">Engineering decisions</h2>
              <ul className="mt-3 space-y-2 text-sm text-[var(--muted)]">
                {project.decisions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
            <section className="panel p-6">
              <h2 className="text-xl font-semibold">Security and reliability</h2>
              <ul className="mt-3 space-y-2 text-sm text-[var(--muted)]">
                {project.security.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          </div>

          <section className="mt-10">
            <h2 className="text-2xl font-semibold">Stack</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <span key={item} className="chip">
                  {item}
                </span>
              ))}
            </div>
          </section>

          {project.slug === "webloom" ? (
            <section className="mt-10">
              <h2 className="text-2xl font-semibold">Live client websites</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {webloomClients.map((client) => (
                  <a
                    key={client.href}
                    href={client.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="panel p-5 transition hover:border-[var(--lime)]"
                  >
                    <h3 className="font-semibold">{client.name}</h3>
                    <p className="mt-2 text-sm text-[var(--muted)]">{client.note}</p>
                  </a>
                ))}
              </div>
            </section>
          ) : null}

          <section className="mt-10">
            <h2 className="text-2xl font-semibold">What I learned</h2>
            <ul className="mt-4 space-y-2 text-[var(--muted)]">
              {project.learnings.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          {project.slug === "voxydocs" ? (
            <section className="mt-10">
              <h2 className="text-2xl font-semibold">Public record</h2>
              <ul className="mt-4 space-y-2 text-[var(--muted)]">
                {publicRecord.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ) : null}

          {project.notes?.length ? (
            <section className="panel mt-10 p-6">
              <h2 className="text-xl font-semibold">Notes</h2>
              <ul className="mt-3 space-y-2 text-sm text-[var(--muted)]">
                {project.notes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ) : null}
        </article>
      </main>
      <Footer />
    </>
  );
}

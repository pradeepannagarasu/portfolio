import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import PrintButton from "@/components/PrintButton";
import {
  certifications,
  education,
  experience,
  itSupport,
  publicProof,
  recognition,
  volunteering,
} from "@/lib/content";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "CV",
  description: "Professional CV for Pradeepan Nagarasu, software engineer in London.",
};

export default function CvPage() {
  return (
    <>
      <Navigation />
      <main id="content" className="pt-28">
        <article className="wrap section">
          <p className="kicker">Curriculum vitae</p>
          <h1 className="display mt-4 text-5xl">{site.name}</h1>
          <p className="lede mt-4">{site.role}</p>
          <p className="mt-3 text-sm text-[var(--muted)]">
            {site.location} · {site.email}
          </p>
          <p className="mt-6 max-w-3xl lede">
            Software engineering, applied AI, cloud delivery and hands-on IT support across Windows,
            Linux and iOS.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={site.links.cvPdf} className="btn btn-primary no-print" download>
              Download CV PDF
            </a>
            <PrintButton />
          </div>

          <section className="mt-12">
            <h2 className="text-2xl font-semibold">IT support</h2>
            <p className="mt-3 max-w-3xl text-sm text-[var(--muted)]">{itSupport.intro}</p>
            <ul className="mt-4 space-y-2 text-sm text-[var(--muted)]">
              {itSupport.environments.map((item) => (
                <li key={item.name}>
                  {item.name}: {item.detail}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-12">
            <h2 className="text-2xl font-semibold">Experience</h2>
            <div className="mt-5 space-y-4">
              {experience.map((item) => (
                <div key={item.org} className="panel p-5">
                  <p className="text-sm text-[var(--lime)]">{item.period}</p>
                  <h3 className="mt-1 font-semibold">
                    {item.title}, {item.org}
                  </h3>
                  <ul className="mt-3 space-y-1 text-sm text-[var(--muted)]">
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-12">
            <h2 className="text-2xl font-semibold">Volunteering</h2>
            <div className="mt-5 space-y-4">
              {volunteering.map((item) => (
                <div key={item.org} className="panel p-5">
                  <p className="text-sm text-[var(--lime)]">{item.period}</p>
                  <h3 className="mt-1 font-semibold">
                    {item.role}, {item.org}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--muted)]">{item.activity}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-12">
            <h2 className="text-2xl font-semibold">Selected work</h2>
            <ul className="mt-4 space-y-2 text-[var(--muted)]">
              {projects.map((project) => (
                <li key={project.slug}>
                  {project.title} — {project.status}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-12">
            <h2 className="text-2xl font-semibold">Education</h2>
            <ul className="mt-4 space-y-2 text-[var(--muted)]">
              {education.map((item) => (
                <li key={item.title}>
                  {item.title}, {item.place}
                  {item.result ? ` — ${item.result}` : ""}
                  {item.period ? ` · ${item.period}` : ""}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-12">
            <h2 className="text-2xl font-semibold">Public channels</h2>
            <ul className="mt-4 space-y-2 text-[var(--muted)]">
              {publicProof.map((item) => (
                <li key={item.label}>
                  {item.label}: {item.value}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-12">
            <h2 className="text-2xl font-semibold">Press</h2>
            <ul className="mt-4 space-y-2 text-[var(--muted)]">
              {recognition.map((item) => (
                <li key={item.href}>
                  {item.outlet}: {item.title} ({item.date})
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-12">
            <h2 className="text-2xl font-semibold">Certifications</h2>
            <ul className="mt-4 space-y-2 text-[var(--muted)]">
              {certifications.map((item) => (
                <li key={item.name}>
                  {item.name} — {item.issuer}, {item.date}
                </li>
              ))}
            </ul>
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}

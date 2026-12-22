import type { Metadata } from "next";
import type { ReactNode } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import PrintButton from "@/components/PrintButton";
import { cv } from "@/lib/cv";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "CV",
  description: "Technical CV for Pradeepan Nagarasu, software developer and application support professional in London.",
};

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="cv-section">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export default function CvPage() {
  return (
    <>
      <Navigation />
      <main id="content" className="cv-page">
        <div className="cv-toolbar no-print">
          <a href={site.links.cvPdf} className="btn btn-primary" download>
            Download CV PDF
          </a>
          <PrintButton />
        </div>

        <article className="cv-sheet">
          <div className="cv-header">
            <h1>{cv.name}</h1>
            <p>{cv.contact}</p>
            <p>{cv.links}</p>
          </div>

          <Section title="PROFESSIONAL PROFILE">
            <p>{cv.profile}</p>
          </Section>

          <Section title="CORE COMPETENCIES">
            {cv.competencies.map((row) => (
              <p key={row[0]}>
                {row[0]} | {row[1]}
              </p>
            ))}
          </Section>

          <Section title="TECHNICAL SKILLS">
            {cv.skills.map(([label, value]) => (
              <p key={label}>
                <strong>{label}:</strong> {value}
              </p>
            ))}
          </Section>

          <Section title="PROFESSIONAL EXPERIENCE">
            {cv.experience.map((role) => (
              <div key={role.title} className="cv-role">
                <h3>{role.title}</h3>
                {"summary" in role && role.summary ? <p className="cv-summary">{role.summary}</p> : null}
                <ul>
                  {role.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </Section>
        </article>

        <article className="cv-sheet">
          <div className="cv-header">
            <h1>{cv.name}</h1>
            <p>{cv.pageTwoSubtitle}</p>
          </div>

          <Section title="SELECTED TECHNICAL PROJECTS">
            {cv.projects.map((project) => (
              <div key={project.title} className="cv-role">
                <h3>{project.title}</h3>
                <ul>
                  {project.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </Section>

          <Section title="TECHNICAL AND OPERATIONAL STRENGTHS">
            <ul>
              {cv.strengths.map(([label, text]) => (
                <li key={label}>
                  <strong>{label}:</strong> {text}
                </li>
              ))}
            </ul>
          </Section>

          <Section title="EDUCATION">
            {cv.education.map((item) => (
              <p key={item}>
                <strong>{item.split(" | ")[0]}</strong>
                {` | ${item.split(" | ").slice(1).join(" | ")}`}
              </p>
            ))}
          </Section>

          <Section title="CERTIFICATIONS">
            {cv.certifications.map((item) => (
              <p key={item}>
                <strong>{item.split(" | ")[0]}</strong>
                {` | ${item.split(" | ").slice(1).join(" | ")}`}
              </p>
            ))}
          </Section>

          <Section title="ADDITIONAL INFORMATION">
            <p>{cv.additional}</p>
          </Section>
        </article>
      </main>
      <Footer />
    </>
  );
}

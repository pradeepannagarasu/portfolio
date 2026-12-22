import Image from "next/image";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Ecosystem from "@/components/Ecosystem";
import ProjectCard from "@/components/ProjectCard";
import StackExplorer from "@/components/StackExplorer";
import EngineeringWorkflow from "@/components/EngineeringWorkflow";
import ContactForm from "@/components/ContactForm";
import CopyEmail from "@/components/CopyEmail";
import LabExplorer from "@/components/LabExplorer";
import Workflow from "@/components/Workflow";
import WritingJournal from "@/components/WritingJournal";
import { FadeIn } from "@/components/MotionPrimitives";
import { projects } from "@/lib/projects";
import {
  aboutTimeline,
  certifications,
  education,
  experience,
  itSupport,
  publicProof,
  recognition,
  volunteering,
  webloomClients,
} from "@/lib/content";
import { site } from "@/lib/site";

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.name,
      jobTitle: "Software Engineer",
      url: site.url,
      image: `${site.url}/founder.jpeg`,
      email: site.email,
      address: {
        "@type": "PostalAddress",
        addressLocality: "London",
        addressCountry: "GB",
      },
      alumniOf: [
        { "@type": "CollegeOrUniversity", name: "University of East London" },
        { "@type": "CollegeOrUniversity", name: "Anna University" },
      ],
      sameAs: [
        site.links.linkedin,
        site.links.github,
        site.links.voxydocs,
        site.links.webloom,
        site.links.hackernoon,
        site.links.youtube,
        site.links.instagram,
      ],
    },
    {
      "@type": "WebSite",
      name: site.name,
      url: site.url,
      about: { "@id": `${site.url}/#person` },
    },
  ],
};

const flagship = projects[0];

export default function Home() {
  return (
    <>
      <Navigation />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <main id="content">
        <section className="relative overflow-hidden pt-28 pb-16 md:pt-36">
          <div className="wrap relative grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
            <FadeIn>
              <p className="kicker">{site.role}</p>
              <h1 className="display mt-5 max-w-3xl text-5xl sm:text-6xl lg:text-7xl">
                Software that has to work after the demo.
              </h1>
              <p className="lede mt-6 max-w-2xl text-lg">
                I design and build product interfaces, applied AI workflows, automation and cloud
                deployments. The same care goes into supporting the people who use those systems on
                Windows, Linux and iOS.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="#work" className="btn btn-primary">
                  View selected work
                </a>
                <a href={site.links.cvPdf} className="btn btn-ghost" download>
                  Download CV
                </a>
                <a href="#contact" className="btn btn-ghost">
                  Contact
                </a>
              </div>
              <dl className="mt-10 grid max-w-2xl grid-cols-2 gap-6 border-t border-[var(--line)] pt-6 sm:grid-cols-4">
                {publicProof.map((item) => (
                  <div key={item.label}>
                    <dt className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">{item.label}</dt>
                    <dd className="mt-1 text-sm">
                      {item.href.startsWith("http") ? (
                        <a href={item.href} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--lime)]">
                          {item.value}
                        </a>
                      ) : (
                        <a href={item.href} className="hover:text-[var(--lime)]">
                          {item.value}
                        </a>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </FadeIn>
            <FadeIn delay={0.08}>
              <div className="portrait-frame">
                <Image
                  src="/founder.jpeg"
                  alt="Portrait of Pradeepan Nagarasu"
                  width={1254}
                  height={1254}
                  priority
                  className="h-auto w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0c0e11] to-transparent p-5">
                  <p className="text-sm font-semibold">{site.name}</p>
                  <p className="text-xs text-[var(--muted)]">{site.location}</p>
                </div>
              </div>
            </FadeIn>
          </div>
          <div className="wrap relative mt-12">
            <Ecosystem />
          </div>
        </section>

        <section id="recognition" className="section bg-[var(--bg-elevated)]">
          <div className="wrap">
            <FadeIn>
              <p className="kicker">Public coverage</p>
              <h2 className="display mt-4 text-4xl sm:text-5xl">Featured writing on the VoxyDocs work.</h2>
              <p className="lede mt-4 max-w-2xl">
                BusinessCloud and Health Tech Digital published profiles of the Peaches Healthcare
                pilot and the engineering behind VoxyDocs.
              </p>
            </FadeIn>
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {recognition.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="panel p-6 transition hover:border-[var(--lime)]"
                >
                  <p className="font-mono text-xs text-[var(--lime)]">{item.date}</p>
                  <h3 className="mt-3 text-2xl font-semibold">{item.outlet}</h3>
                  <p className="mt-2 text-sm text-[var(--muted)]">{item.title}</p>
                  <p className="lede mt-4 text-sm">{item.detail}</p>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="work" className="section">
          <div className="wrap">
            <FadeIn>
              <p className="kicker">Featured work</p>
              <h2 className="display mt-4 text-4xl sm:text-5xl">Products, workflows and delivery.</h2>
            </FadeIn>

            <FadeIn className="mt-10">
              <article className="panel overflow-hidden">
                <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
                  <div className="p-6 sm:p-8">
                    <p className="kicker">Flagship product</p>
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <h3 className="display text-4xl sm:text-5xl">{flagship.title}</h3>
                      <span className="status">{flagship.status}</span>
                    </div>
                    <p className="mt-3 text-sm text-[var(--muted)]">{flagship.role}</p>
                    <p className="lede mt-5">{flagship.summary}</p>
                    <div className="mt-6">
                      <Workflow steps={flagship.workflow} />
                    </div>
                    <div className="mt-8 flex flex-wrap gap-3">
                      <Link href="/work/voxydocs" className="btn btn-primary">
                        Read the VoxyDocs case study
                      </Link>
                      <a href={site.links.voxydocs} className="btn btn-ghost" target="_blank" rel="noopener noreferrer">
                        Visit voxydocs.com
                      </a>
                    </div>
                  </div>
                  {flagship.image ? (
                    <div className="border-t border-[var(--line)] lg:border-l lg:border-t-0">
                      <Image
                        src={flagship.image}
                        alt={flagship.imageAlt || flagship.title}
                        width={835}
                        height={702}
                        className="h-full w-full object-cover object-left-top"
                      />
                    </div>
                  ) : null}
                </div>
              </article>
            </FadeIn>

            <div className="mt-5 grid gap-5 md:grid-cols-2">
              {projects.slice(1).map((project) => (
                <FadeIn key={project.slug}>
                  <ProjectCard project={project} />
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="section bg-[var(--bg-elevated)]">
          <div className="wrap grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
            <FadeIn>
              <p className="kicker">About</p>
              <h2 className="display mt-4 text-4xl sm:text-5xl">From computer science to products people rely on.</h2>
              <div className="mt-6 space-y-5 lede">
                <p>
                  I studied Computer Science and Engineering, then Cloud Computing at the University of
                  East London, graduating with Distinction. The useful part of that path was learning how
                  to take a system from an idea to something that can be deployed, supported and improved.
                </p>
                <p>
                  I now build software products, AI-assisted workflows and client websites. VoxyDocs is
                  the clearest example: a live product shaped by a real care-setting access problem, then
                  engineered around QR and NFC access, reviewable AI extraction and auditable sharing.
                </p>
                <p>
                  Alongside that product work, I provide practical IT support and keep systems usable for
                  the people who depend on them.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={0.06}>
              <ol className="relative space-y-6 pl-8">
                <span className="timeline-line" aria-hidden="true" />
                {aboutTimeline.map((item) => (
                  <li key={item.title} className="relative">
                    <span className="absolute -left-[1.55rem] top-1.5 h-3 w-3 rounded-full bg-[var(--lime)]" />
                    <p className="font-mono text-xs text-[var(--lime)]">{item.period}</p>
                    <h3 className="mt-1 text-xl font-semibold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{item.text}</p>
                  </li>
                ))}
              </ol>
            </FadeIn>
          </div>
        </section>

        <section id="support" className="section">
          <div className="wrap">
            <FadeIn>
              <p className="kicker">IT support</p>
              <h2 className="display mt-4 max-w-3xl text-4xl sm:text-5xl">{itSupport.title}</h2>
              <p className="lede mt-5 max-w-2xl">{itSupport.intro}</p>
            </FadeIn>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {itSupport.environments.map((item, index) => (
                <FadeIn key={item.name} delay={index * 0.05}>
                  <article className="os-card">
                    <p className="font-mono text-xs tracking-[0.18em] text-[var(--lime)]">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-4 text-2xl font-semibold">{item.name}</h3>
                    <p className="lede mt-3 text-sm">{item.detail}</p>
                  </article>
                </FadeIn>
              ))}
            </div>
            <FadeIn className="mt-8">
              <ul className="grid gap-3 md:grid-cols-2">
                {itSupport.practices.map((practice) => (
                  <li key={practice} className="panel px-5 py-4 text-sm text-[var(--muted)]">
                    {practice}
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>
        </section>

        <section id="stack" className="section bg-[var(--bg-elevated)]">
          <div className="wrap">
            <FadeIn>
              <p className="kicker">Technical expertise</p>
              <h2 className="display mt-4 text-4xl sm:text-5xl">The stack behind the work.</h2>
              <p className="lede mt-4 max-w-2xl">
                Grouped by engineering and support discipline. Terraform remains a current learning
                area. AWS appears here as Academy training.
              </p>
            </FadeIn>
            <div className="mt-10">
              <StackExplorer />
            </div>
          </div>
        </section>

        <section id="lab" className="section">
          <div className="wrap">
            <FadeIn>
              <p className="kicker">AI and automation</p>
              <h2 className="display mt-4 text-4xl sm:text-5xl">Where automation stops and review begins.</h2>
              <p className="lede mt-4 max-w-2xl">
                Each workflow shows the input, the automated step, the human check and the output.
              </p>
            </FadeIn>
            <div className="mt-10">
              <LabExplorer />
            </div>
          </div>
        </section>

        <section id="experience" className="section bg-[var(--bg-elevated)]">
          <div className="wrap">
            <FadeIn>
              <p className="kicker">Experience</p>
              <h2 className="display mt-4 text-4xl sm:text-5xl">Engineering and product roles.</h2>
            </FadeIn>
            <ol className="relative mt-10 space-y-5 pl-8">
              <span className="timeline-line" aria-hidden="true" />
              {experience.map((item) => (
                <li key={item.org} className="panel relative p-6">
                  <span className="absolute -left-[1.55rem] top-7 h-3 w-3 rounded-full bg-[var(--lime)]" />
                  <p className="font-mono text-xs text-[var(--lime)]">{item.period}</p>
                  <h3 className="mt-2 text-2xl font-semibold">{item.title}</h3>
                  <p className="text-[var(--muted)]">{item.org}</p>
                  <ul className="mt-4 space-y-2 text-sm text-[var(--muted)]">
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="volunteering" className="section">
          <div className="wrap">
            <FadeIn>
              <p className="kicker">Volunteering</p>
              <h2 className="display mt-4 text-4xl sm:text-5xl">Support work that informed the products.</h2>
            </FadeIn>
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {volunteering.map((item) => (
                <article key={item.org} className="panel p-6">
                  <p className="font-mono text-xs text-[var(--lime)]">{item.period}</p>
                  <h3 className="mt-2 text-2xl font-semibold">{item.role}</h3>
                  <p className="text-[var(--muted)]">{item.org}</p>
                  <p className="lede mt-4">{item.activity}</p>
                  <p className="mt-3 text-sm text-[var(--muted)]">{item.skills}</p>
                  <p className="mt-2 text-sm text-[var(--muted)]">{item.contribution}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="education" className="section bg-[var(--bg-elevated)]">
          <div className="wrap grid gap-10 lg:grid-cols-2">
            <div>
              <p className="kicker">Education</p>
              <h2 className="display mt-4 text-4xl">Academic foundation.</h2>
              <div className="mt-8 space-y-4">
                {education.map((item) => (
                  <article key={item.title} className="panel p-5">
                    <h3 className="text-xl font-semibold">{item.title}</h3>
                    <p className="text-[var(--muted)]">{item.place}</p>
                    <p className="mt-2 text-sm text-[var(--lime)]">
                      {[item.result, item.period].filter(Boolean).join(" · ")}
                    </p>
                    {item.detail ? <p className="mt-3 text-sm text-[var(--muted)]">{item.detail}</p> : null}
                  </article>
                ))}
              </div>
            </div>
            <div>
              <p className="kicker">Certifications</p>
              <h2 className="display mt-4 text-4xl">Formal training.</h2>
              <div className="mt-8 space-y-4">
                {certifications.map((item) => (
                  <article key={item.name} className="panel p-5">
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="mt-1 text-sm text-[var(--muted)]">
                      {item.issuer} · {item.date}
                    </p>
                    {"href" in item && item.href ? (
                      <a
                        className="mt-3 inline-block text-sm text-[var(--lime)]"
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        View credential
                      </a>
                    ) : null}
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="process" className="section">
          <div className="wrap">
            <FadeIn>
              <p className="kicker">Engineering workflow</p>
              <h2 className="display mt-4 text-4xl sm:text-5xl">How a problem becomes a deployed system.</h2>
            </FadeIn>
            <div className="mt-10">
              <EngineeringWorkflow />
            </div>
          </div>
        </section>

        <section className="section bg-[var(--bg-elevated)]">
          <div className="wrap">
            <p className="kicker">Client delivery</p>
            <h2 className="display mt-4 text-4xl">Selected live websites.</h2>
            <p className="lede mt-4 max-w-2xl">
              Public client work delivered through Webloom Network.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {webloomClients.map((client) => (
                <a
                  key={client.href}
                  href={client.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="panel p-5 transition hover:border-[var(--lime)]"
                >
                  <h3 className="text-xl font-semibold">{client.name}</h3>
                  <p className="mt-2 text-sm text-[var(--muted)]">{client.note}</p>
                </a>
              ))}
            </div>
            <div className="shot mt-6">
              <Image
                src="/work/kooke.png"
                alt="Kooké café website homepage"
                width={1440}
                height={900}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </section>

        <section id="writing" className="section">
          <div className="wrap">
            <WritingJournal showPageLink />
          </div>
        </section>

        <section id="contact" className="section bg-[var(--bg-elevated)]">
          <div className="wrap grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="kicker">Contact</p>
              <h2 className="display mt-4 text-4xl sm:text-5xl">Start a conversation.</h2>
              <p className="lede mt-5 max-w-md">
                Open to software engineering, applied AI, product delivery and IT support conversations.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a className="btn btn-primary" href={`mailto:${site.email}`}>
                  Email {site.email}
                </a>
                <CopyEmail />
              </div>
              <div className="mt-8 space-y-3 text-[var(--muted)]">
                <p>
                  LinkedIn:{" "}
                  <a className="text-[var(--lime)]" href={site.links.linkedin} target="_blank" rel="noopener noreferrer">
                    linkedin.com/in/pradeepan-nagarasu
                  </a>
                </p>
                <p>
                  GitHub:{" "}
                  <a className="text-[var(--lime)]" href={site.links.github} target="_blank" rel="noopener noreferrer">
                    github.com/pradeepannagarasu
                  </a>
                </p>
                <p>
                  YouTube:{" "}
                  <a className="text-[var(--lime)]" href={site.links.youtube} target="_blank" rel="noopener noreferrer">
                    youtube.com/@iampradeepan
                  </a>
                </p>
                <p>
                  Instagram:{" "}
                  <a className="text-[var(--lime)]" href={site.links.instagram} target="_blank" rel="noopener noreferrer">
                    instagram.com/iampradeepan_
                  </a>
                </p>
                <p>
                  HackerNoon:{" "}
                  <a className="text-[var(--lime)]" href={site.links.hackernoon} target="_blank" rel="noopener noreferrer">
                    hackernoon.com/u/pradeepan
                  </a>
                </p>
                <p>
                  VoxyDocs:{" "}
                  <a className="text-[var(--lime)]" href={site.links.voxydocs} target="_blank" rel="noopener noreferrer">
                    voxydocs.com
                  </a>
                </p>
                <p>
                  Webloom:{" "}
                  <a className="text-[var(--lime)]" href={site.links.webloom} target="_blank" rel="noopener noreferrer">
                    webloom.network
                  </a>
                </p>
                <p>
                  <a className="text-[var(--lime)]" href={site.links.cvPdf} download>
                    Download CV PDF
                  </a>
                  {" · "}
                  <Link className="text-[var(--lime)]" href="/cv">
                    View CV
                  </Link>
                </p>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

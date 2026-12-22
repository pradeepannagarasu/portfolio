import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { writingNotes } from "@/lib/content";
import { site } from "@/lib/site";
import { FadeIn } from "@/components/MotionPrimitives";
import NoteArt from "@/components/NoteArt";

type WritingJournalProps = {
  headingLevel?: "h1" | "h2";
  showPageLink?: boolean;
};

const WritingJournal = ({ headingLevel = "h2", showPageLink = false }: WritingJournalProps) => {
  const Heading = headingLevel;
  const [lead, ...rest] = writingNotes;

  return (
    <div>
      <div className="journal-head">
        <div className="max-w-3xl">
          <p className="kicker">Engineering journal</p>
          <Heading className="display mt-4 text-5xl sm:text-6xl">Writing</Heading>
          <p className="lede mt-5 max-w-2xl text-lg">
            Engineering notes, technical explorations and lessons from building real-world software.
          </p>
        </div>
        <div className="flex flex-col items-start gap-4 lg:items-end">
          <a
            href={site.links.hackernoon}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-[var(--muted)] transition hover:text-[var(--lime)]"
          >
            HackerNoon profile
            <ExternalLink size={14} aria-hidden="true" />
            <span className="sr-only">opens in a new tab</span>
          </a>
          {showPageLink ? (
            <Link href="/writing" className="inline-flex items-center gap-2 text-sm text-[var(--lime)]">
              Open the journal
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          ) : null}
        </div>
      </div>

      <FadeIn className="mt-12">
        <article className="journal-card journal-lead">
          <div className="journal-art journal-art-lead">
            <NoteArt tone={lead.tone} />
          </div>
          <div className="flex flex-col justify-center p-7 sm:p-10">
            <div className="flex items-center justify-between gap-4">
              <p className="font-mono text-xs tracking-[0.2em] text-[var(--lime)]">{lead.number}</p>
              <span className="status">UPCOMING</span>
            </div>
            <h3 className="mt-6 text-3xl font-semibold leading-tight sm:text-4xl">{lead.title}</h3>
            <p className="lede mt-4 max-w-xl text-base">{lead.summary}</p>
          </div>
        </article>
      </FadeIn>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {rest.map((note, index) => (
          <FadeIn
            key={note.number}
            delay={index * 0.05}
            className={index === rest.length - 1 ? "md:col-span-2" : ""}
          >
            <article className={`journal-card ${index === rest.length - 1 ? "journal-lead" : ""}`}>
              <div className={`journal-art ${index === rest.length - 1 ? "journal-art-lead" : ""}`}>
                <NoteArt tone={note.tone} />
              </div>
              <div className="p-6 sm:p-7">
                <div className="flex items-center justify-between gap-4">
                  <p className="font-mono text-xs tracking-[0.2em] text-[var(--lime)]">{note.number}</p>
                  <span className="status">UPCOMING</span>
                </div>
                <h3 className="mt-5 text-2xl font-semibold leading-snug">{note.title}</h3>
                <p className="lede mt-3">{note.summary}</p>
              </div>
            </article>
          </FadeIn>
        ))}
      </div>
    </div>
  );
};

export default WritingJournal;

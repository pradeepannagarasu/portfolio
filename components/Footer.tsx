import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { site } from "@/lib/site";

const Footer = () => {
  return (
    <footer className="border-t border-[var(--line)] py-10">
      <div className="wrap flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold">{site.name}</p>
          <p className="mt-1 max-w-md text-sm text-[var(--muted)]">
            Software engineering, applied AI, cloud delivery and hands-on IT support.
          </p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-[var(--muted)]">
          <a href={site.links.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a
            href={site.links.hackernoon}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1"
          >
            HackerNoon
            <ExternalLink size={13} aria-hidden="true" />
          </a>
          <a href={site.links.youtube} target="_blank" rel="noopener noreferrer">
            YouTube
          </a>
          <a href={site.links.instagram} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
          <Link href="/writing">Writing</Link>
          <Link href="/cv">CV</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

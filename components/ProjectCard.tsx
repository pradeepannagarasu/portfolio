import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects";

const ProjectCard = ({ project, featured = false }: { project: Project; featured?: boolean }) => {
  return (
    <Link
      href={`/work/${project.slug}`}
      className={`panel group block overflow-hidden transition hover:border-[var(--lime)] ${
        featured ? "md:col-span-2" : ""
      }`}
    >
      {project.image ? (
        <div className="shot rounded-none border-0 border-b border-[var(--line)]">
          <Image
            src={project.image}
            alt={project.imageAlt || project.title}
            width={1440}
            height={900}
            className="h-52 w-full object-cover object-top transition duration-500 group-hover:scale-[1.02] md:h-64"
          />
        </div>
      ) : null}
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <p className="font-mono text-xs text-[var(--lime)]">{project.number}</p>
          <span className="status">{project.status}</span>
        </div>
        <h3 className={`mt-5 font-semibold ${featured ? "text-3xl" : "text-2xl"}`}>{project.title}</h3>
        <p className="mt-2 text-sm text-[var(--muted)]">{project.category}</p>
        <p className="lede mt-4">{project.summary}</p>
        <p className="mt-6 inline-flex items-center gap-2 text-sm text-[var(--lime)]">
          Read case study
          <ArrowUpRight size={16} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </p>
      </div>
    </Link>
  );
};

export default ProjectCard;

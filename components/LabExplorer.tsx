"use client";

import { useState } from "react";
import { labItems } from "@/lib/content";
import Workflow from "@/components/Workflow";

const LabExplorer = () => {
  const [active, setActive] = useState(0);
  const item = labItems[active];

  return (
    <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
      <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col">
        {labItems.map((entry, index) => (
          <button
            key={entry.id}
            type="button"
            onClick={() => setActive(index)}
            className={`panel min-w-[200px] px-4 py-4 text-left ${
              active === index ? "border-[var(--lime)]" : ""
            }`}
          >
            <span className="font-mono text-[11px] text-[var(--lime)]">0{index + 1}</span>
            <span className="mt-1 block font-semibold">{entry.title}</span>
          </button>
        ))}
      </div>
      <article className="panel p-6 sm:p-8">
        <h3 className="text-2xl font-semibold">{item.title}</h3>
        <div className="mt-6">
          <Workflow steps={[...item.flow]} />
        </div>
        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-xs uppercase tracking-[0.16em] text-[var(--lime)]">Input</dt>
            <dd className="mt-1 text-sm text-[var(--muted)]">{item.input}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.16em] text-[var(--lime)]">Processing</dt>
            <dd className="mt-1 text-sm text-[var(--muted)]">{item.processing}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.16em] text-[var(--lime)]">Validation</dt>
            <dd className="mt-1 text-sm text-[var(--muted)]">{item.validation}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.16em] text-[var(--lime)]">Output</dt>
            <dd className="mt-1 text-sm text-[var(--muted)]">{item.output}</dd>
          </div>
        </dl>
        <p className="mt-6 text-sm text-[var(--muted)]">Automated: {item.automated}</p>
        <p className="mt-2 text-sm text-[var(--muted)]">Human approval: {item.human}</p>
      </article>
    </div>
  );
};

export default LabExplorer;

"use client";

import { useState } from "react";
import { engineeringStages } from "@/lib/content";

const EngineeringWorkflow = () => {
  const [active, setActive] = useState(0);
  const stage = engineeringStages[active];

  return (
    <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col">
        {engineeringStages.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActive(index)}
            className={`panel min-w-[180px] px-4 py-3 text-left transition hover:border-[var(--lime)] ${
              active === index ? "border-[var(--lime)]" : ""
            }`}
          >
            <span className="font-mono text-[11px] text-[var(--lime)]">{item.id}</span>
            <span className="mt-1 block font-semibold">{item.title}</span>
          </button>
        ))}
      </div>
      <div className="panel p-6 sm:p-8">
        <p className="kicker">{stage.id}</p>
        <h3 className="display mt-3 text-4xl">{stage.title}</h3>
        <p className="lede mt-4 max-w-xl">{stage.text}</p>
      </div>
    </div>
  );
};

export default EngineeringWorkflow;

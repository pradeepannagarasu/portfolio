"use client";

import { useMemo, useState } from "react";
import { stackGroups } from "@/lib/content";

const StackExplorer = () => {
  const [active, setActive] = useState<(typeof stackGroups)[number]["id"] | "all">("all");

  const groups = useMemo(
    () => (active === "all" ? stackGroups : stackGroups.filter((group) => group.id === active)),
    [active],
  );

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        <button
          type="button"
          className={`chip ${active === "all" ? "border-[var(--lime)] text-[var(--lime)]" : ""}`}
          onClick={() => setActive("all")}
        >
          All
        </button>
        {stackGroups.map((group) => (
          <button
            key={group.id}
            type="button"
            className={`chip ${active === group.id ? "border-[var(--lime)] text-[var(--lime)]" : ""}`}
            onClick={() => setActive(group.id)}
          >
            {group.label}
          </button>
        ))}
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {groups.map((group) => (
          <section key={group.id} className="panel p-5">
            <h3 className="text-lg font-semibold">{group.label}</h3>
            <ul className="mt-4 grid gap-3">
              {group.items.map((item) => (
                <li
                  key={item.name}
                  className="flex gap-3 rounded-2xl border border-transparent p-2 transition hover:border-[var(--line)] hover:bg-[var(--bg-soft)]"
                >
                  <span className="mark" aria-hidden="true">
                    {item.mark}
                  </span>
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-[var(--muted)]">{item.note}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
};

export default StackExplorer;

"use client";

import { useState } from "react";
import type { ToolboxTalk } from "@/content/resources";
import { Download } from "./icons";

export function TalkList({ talks }: { talks: ToolboxTalk[] }) {
  const topics = ["All", ...Array.from(new Set(talks.map((t) => t.topic)))];
  const [active, setActive] = useState("All");
  const shown = active === "All" ? talks : talks.filter((t) => t.topic === active);

  return (
    <div>
      <div role="group" aria-label="Filter by topic" className="flex flex-wrap gap-2">
        {topics.map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={active === t}
            onClick={() => setActive(t)}
            className={`label min-h-10 border px-4 py-2 transition-colors ${
              active === t ? "border-ink bg-ink !text-white" : "border-line bg-white hover:border-ink"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <ul className="mt-10 divide-y divide-line border-y border-line">
        {shown.map((t) => (
          <li key={t.slug} className="grid gap-4 py-7 md:grid-cols-12 md:items-center md:gap-8">
            <div className="md:col-span-2">
              <span className="label border border-line bg-white px-2.5 py-1">{t.topic}</span>
            </div>
            <div className="md:col-span-6">
              <h3 className="text-2xl font-bold">{t.title}</h3>
              <p className="mt-1.5 max-w-xl text-steel">{t.summary}</p>
            </div>
            <div className="md:col-span-4 md:text-right">
              {t.file ? (
                <a href={t.file} download className="btn btn-dark !min-h-11 whitespace-nowrap !px-5 !py-2.5 !text-[0.95rem]">
                  <Download /> Download PDF
                </a>
              ) : (
                <span className="label">Coming soon</span>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

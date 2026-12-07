"use client";

import { useState } from "react";
import { site } from "@/data/site";

export function Workbench() {
  const [selectedArea, setSelectedArea] = useState(site.focusAreas[0]);

  return (
    <aside
      aria-labelledby="workbench-title"
      className="border-x border-b border-surface-2 border-t-4 border-t-accent bg-canvas"
    >
      <div className="flex items-center justify-between gap-4 border-b border-surface-2 px-5 py-4">
        <div className="flex items-center gap-3">
          <span className="grid size-10 shrink-0 place-items-center border border-surface-2 bg-surface font-semibold text-accent-soft">
            {site.initials}
          </span>
          <div>
            <h2 id="workbench-title" className="font-semibold text-fg">
              How I work
            </h2>
            <p className="text-sm text-muted">Experience at a glance</p>
          </div>
        </div>
        <span className="flex shrink-0 items-center gap-2 text-sm text-muted">
          <span aria-hidden="true" className="size-2 rounded-full bg-signal" />
          {selectedArea.label}
        </span>
      </div>

      <div className="p-5 sm:p-6">
        <p className="text-sm font-medium text-fg">Choose an area</p>
        <div role="group" aria-label="Explore work areas" className="mt-3 grid grid-cols-3 gap-2">
          {site.focusAreas.map((area) => (
            <button
              key={area.label}
              type="button"
              aria-pressed={selectedArea.label === area.label}
              aria-controls="workbench-detail"
              onClick={() => setSelectedArea(area)}
              className={`min-h-12 border px-3 py-2 text-left text-sm font-medium transition-colors ${
                selectedArea.label === area.label
                  ? "border-accent bg-accent text-canvas"
                  : "border-surface-2 bg-canvas text-muted hover:border-accent hover:text-fg"
              }`}
            >
              {area.label}
            </button>
          ))}
        </div>

        <div
          id="workbench-detail"
          aria-live="polite"
          aria-atomic="true"
          className="mt-6 border-l-2 border-signal pl-4 sm:pl-5"
        >
          <div key={selectedArea.label} className="workbench-detail">
            <p className="text-sm font-medium text-accent-soft">{selectedArea.period}</p>
            <h3 className="mt-2 text-2xl font-semibold leading-tight tracking-tight text-fg">
              {selectedArea.heading}
            </h3>
            <p className="mt-3 leading-relaxed text-muted">{selectedArea.summary}</p>
            <ul className="mt-5 grid gap-2 text-sm text-fg sm:grid-cols-3">
              {selectedArea.details.map((detail) => (
                <li key={detail} className="flex items-start gap-2">
                  <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 bg-signal" />
                  {detail}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </aside>
  );
}

"use client";

import React, { useState } from "react";

const StudentTools = () => {
  const [paused, setPaused] = useState(false);

  const tools = [
    { name: "Compress PDF", desc: "Shrink a PDF to fit upload limits", url: "https://unodoc.in/compress-pdf", tag: "PDF" },
    { name: "Merge PDF", desc: "Combine multiple PDFs into one", url: "https://unodoc.in/merge-pdf", tag: "PDF" },
    { name: "Split PDF", desc: "Extract specific pages cleanly", url: "https://unodoc.in/split-pdf", tag: "PDF" },
    { name: "JPG to PDF", desc: "Turn scanned photos into a PDF", url: "https://unodoc.in/jpg-to-pdf", tag: "PDF" },
    { name: "PDF to JPG", desc: "Save PDF pages as images", url: "https://unodoc.in/pdf-to-jpg", tag: "PDF" },
    { name: "Resize Photo", desc: "Match college & exam photo sizes", url: "https://unodoc.in/resize-image", tag: "Photo" },
    { name: "Compress Image", desc: "Reduce image KB without blur", url: "https://unodoc.in/compress-image", tag: "Photo" },
    { name: "Sign & Stamp", desc: "Prepare clean signature scans", url: "https://unodoc.in/tools", tag: "Photo" },
  ];

  return (
    <section
      id="student-tools"
      className="bg-bg-main pt-10 sm:pt-14 scroll-mt-24"
      aria-label="Free student tools by UnoDoc"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[60px]">
        <div className="overflow-hidden rounded-3xl border-2 border-amber-400 shadow-[0_0_0_6px_rgba(251,191,36,0.15),0_12px_32px_-12px_rgba(245,158,11,0.5)] bg-gradient-to-br from-amber-400/15 via-bg-card to-brand-secondary/10">
          <div className="flex flex-col gap-4 p-5 sm:px-8 sm:pt-7 sm:pb-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="flex items-center gap-3 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-brand-ink">
                <span className="h-px w-8 bg-brand-ink/60" aria-hidden="true" />
                <span className="inline-flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400/70" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-400" />
                  </span>
                  Student tools · by UnoDoc
                </span>
              </p>
              <h2 className="mt-2.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-text-main">
                Quick help with your files
                <span className="ml-2 inline-block align-middle rounded-full bg-emerald-500 px-2.5 py-0.5 text-xs font-extrabold tracking-wide text-white">
                  FREE
                </span>
              </h2>
              <p className="mt-1.5 text-sm text-text-muted">
                Free PDF and photo tools, no sign-up needed. They open on
                unodoc.in in a new tab.
              </p>
            </div>

            <a
              href="https://unodoc.in/tools"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-extrabold text-indigo-950 shadow-sm hover:bg-amber-300 transition"
            >
              See all tools
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
              </svg>
            </a>
          </div>

          <div className="pb-5 sm:pb-7">
            <div className="flex items-center justify-end gap-3 px-5 sm:px-8 mb-2">
              <button
                type="button"
                onClick={() => setPaused(!paused)}
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-text-muted hover:text-text-main hover:bg-bg-card cursor-pointer"
                aria-label={paused ? "Play student tools" : "Pause student tools"}
                title={paused ? "Play" : "Pause"}
              >
                {paused ? "▶" : "❚❚"}
              </button>
            </div>

            <div className="relative overflow-hidden animate-marquee-paused">
              <div className="flex">
                {[0, 1].map((dup) => (
                  <div
                    key={dup}
                    aria-hidden={dup === 1}
                    className="flex gap-3 pr-3 shrink-0 animate-marquee"
                    style={paused ? { animationPlayState: "paused" } : undefined}
                  >
                    {tools.map((tool) => (
                      <a
                        key={`${dup}-${tool.name}`}
                        href={tool.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        tabIndex={dup === 1 ? -1 : undefined}
                        className="flex-shrink-0 w-[230px] rounded-2xl border border-border-main bg-bg-card p-4 hover:border-amber-400 transition-colors"
                      >
                        <span className="inline-block rounded-md bg-brand-primary/10 px-2 py-0.5 text-[11px] font-bold text-brand-ink">
                          {tool.tag}
                        </span>
                        <p className="mt-2 text-sm font-bold text-text-main">
                          {tool.name}
                        </p>
                        <p className="mt-0.5 text-xs text-text-muted">{tool.desc}</p>
                      </a>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StudentTools;

"use client";

import React from "react";
import Link from "next/link";

const UniversityCornerBanner = () => {
  return (
    <section className="bg-bg-main">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[60px] py-8">
        <Link
          href="/university"
          className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-border-main bg-bg-card p-6 hover:border-brand-primary/60 transition-colors"
        >
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary">
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5"
                />
              </svg>
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-ink">
                University Corner
              </p>
              <h2 className="mt-1 text-lg sm:text-xl font-extrabold text-text-main">
                AKU / BEU syllabus, results and CGPA calculator
              </h2>
              <p className="mt-1 text-sm text-text-muted">
                Official result, syllabus and exam-schedule links in one place.
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1 text-sm font-semibold text-brand-primary">
            Open
            <svg
              className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
              />
            </svg>
          </span>
        </Link>
      </div>
    </section>
  );
};

export default UniversityCornerBanner;

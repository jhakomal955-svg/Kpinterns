"use client";

import React from "react";
import Link from "next/link";

const NptelUpdates = () => {
  const courses = [
    {
      institute: "IIT Kharagpur",
      title: "Programming in Java",
      duration: "12 Weeks",
      url: "https://onlinecourses.nptel.ac.in/",
    },
    {
      institute: "IIT Madras",
      title: "The Joy of Computing using Python",
      duration: "12 Weeks",
      url: "https://onlinecourses.nptel.ac.in/",
    },
    {
      institute: "IIT Bombay",
      title: "Data Base Management System",
      duration: "8 Weeks",
      url: "https://onlinecourses.nptel.ac.in/",
    },
    {
      institute: "IIT Roorkee",
      title: "Cloud Computing",
      duration: "12 Weeks",
      url: "https://onlinecourses.nptel.ac.in/",
    },
    {
      institute: "IIT Kanpur",
      title: "Soft Skills & Personality Development",
      duration: "8 Weeks",
      url: "https://onlinecourses.nptel.ac.in/",
    },
  ];

  return (
    <section
      className="bg-bg-main pt-10 sm:pt-14"
      aria-label="NPTEL course registration updates"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[60px]">
        <div className="overflow-hidden rounded-3xl border border-brand-primary/25 bg-gradient-to-br from-brand-primary/10 via-bg-card to-brand-secondary/10">
          <div className="flex flex-col gap-4 p-5 sm:px-8 sm:pt-7 sm:pb-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="flex items-center gap-3 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-brand-ink">
                <span className="h-px w-8 bg-brand-ink/60" aria-hidden="true" />
                <span className="inline-flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/70" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  NPTEL updates · January 2027 semester
                </span>
              </p>
              <h2 className="mt-2.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-text-main">
                NPTEL registrations
              </h2>
              <p className="mt-1.5 text-sm text-text-muted">
                Popular courses from top institutes like the IITs: registration
                open now
              </p>
            </div>

            <Link
              href="/nptel-updates"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-brand-primary px-5 py-3 text-sm font-bold text-white shadow-sm hover:opacity-90 transition"
            >
              View all updates
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>

          <div className="space-y-3 pb-5 sm:pb-7">
            <p className="inline-flex items-center gap-2 text-sm font-bold text-text-main px-5 sm:px-8">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Registration open now
            </p>
            <div className="relative overflow-hidden animate-marquee-paused pb-1">
              <div className="flex">
                {[0, 1].map((dup) => (
                  <div
                    key={dup}
                    aria-hidden={dup === 1}
                    className="flex gap-3 pr-3 shrink-0 animate-marquee"
                  >
                    {courses.map((c) => (
                      <a
                        key={`${dup}-${c.title}`}
                        href={c.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        tabIndex={dup === 1 ? -1 : undefined}
                        className="flex-shrink-0 w-[260px] rounded-2xl border border-border-main bg-bg-card p-4 hover:border-brand-primary/50 transition-colors"
                      >
                        <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-brand-ink">
                          <span>{c.institute}</span>
                          <span className="rounded-full bg-emerald-500/10 text-emerald-600 px-2 py-0.5">
                            {c.duration}
                          </span>
                        </div>
                        <p className="mt-2 text-sm font-bold text-text-main line-clamp-1">
                          {c.title}
                        </p>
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

export default NptelUpdates;

import React from "react";

export default function NptelUpdatesPage() {
  const courses = [
    { institute: "IIT Kharagpur", title: "Programming in Java", duration: "12 Weeks", status: "Registration open" },
    { institute: "IIT Madras", title: "The Joy of Computing using Python", duration: "12 Weeks", status: "Registration open" },
    { institute: "IIT Bombay", title: "Data Base Management System", duration: "8 Weeks", status: "Registration open" },
    { institute: "IIT Roorkee", title: "Cloud Computing", duration: "12 Weeks", status: "Registration open" },
    { institute: "IIT Kanpur", title: "Soft Skills & Personality Development", duration: "8 Weeks", status: "Registration open" },
    { institute: "IIT Delhi", title: "Introduction to Machine Learning", duration: "12 Weeks", status: "Opening soon" },
  ];

  return (
    <main className="bg-bg-main min-h-screen py-14 sm:py-20">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[60px]">
        <p className="flex items-center gap-3 text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-brand-ink mb-4">
          <span className="h-px w-8 bg-brand-ink/60" aria-hidden="true" />
          NPTEL
        </p>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-text-main">
          NPTEL Course <span className="kp-mark">Registration Updates</span>
        </h1>
        <p className="mt-4 max-w-2xl text-base text-text-muted leading-relaxed">
          Track trending NPTEL certification courses and enrolment windows
          curated for students. All course registrations and examinations are
          conducted directly by NPTEL—use the link on any card to visit the
          official portal.
        </p>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((c) => (
            <div
              key={c.title}
              className="rounded-2xl border border-border-main bg-bg-card p-6 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-bold">
                  <span className="text-brand-ink">{c.institute}</span>
                  <span className="rounded-full bg-emerald-500/10 text-emerald-600 px-2.5 py-0.5">
                    {c.status}
                  </span>
                </div>
                <h2 className="mt-3 text-lg font-extrabold text-text-main">
                  {c.title}
                </h2>
                <p className="mt-1 text-xs text-text-muted">
                  Duration: {c.duration}
                </p>
              </div>
              <a
                href="https://onlinecourses.nptel.ac.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-xl bg-brand-primary px-4 py-2.5 text-sm font-bold text-white hover:bg-brand-primary/90 transition"
              >
                Open on NPTEL &rarr;
              </a>
            </div>
          ))}
        </div>

        <p className="mt-8 text-xs text-text-muted">
          Schedule details are sourced from public NPTEL announcements and
          reviewed regularly; always confirm final dates on the official NPTEL
          website. KpInterns operates independently and is not affiliated with
          NPTEL.
        </p>
      </div>
    </main>
  );
}

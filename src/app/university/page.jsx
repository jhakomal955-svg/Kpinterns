"use client";

import React, { useState } from "react";

export default function UniversityCornerPage() {
  const [subjects, setSubjects] = useState([
    { name: "Subject 1", credits: 4, gradePoint: 9 },
    { name: "Subject 2", credits: 4, gradePoint: 8 },
    { name: "Subject 3", credits: 3, gradePoint: 9 },
  ]);

  const totalCredits = subjects.reduce((s, x) => s + Number(x.credits || 0), 0);
  const weightedSum = subjects.reduce(
    (s, x) => s + Number(x.credits || 0) * Number(x.gradePoint || 0),
    0
  );
  const sgpa = totalCredits > 0 ? (weightedSum / totalCredits).toFixed(2) : "0.00";
  const percentage = (Math.max(0, Number(sgpa) - 0.75) * 10).toFixed(1);

  const addSubject = () =>
    setSubjects([
      ...subjects,
      { name: `Subject ${subjects.length + 1}`, credits: 3, gradePoint: 8 },
    ]);

  return (
    <main className="bg-bg-main min-h-screen py-14 sm:py-20">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[60px]">
        <p className="flex items-center gap-3 text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-brand-ink mb-4">
          <span className="h-px w-8 bg-brand-ink/60" aria-hidden="true" />
          University Corner
        </p>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-text-main">
          AKU and BEU, <span className="kp-mark">in one place</span>
        </h1>
        <p className="mt-4 max-w-2xl text-base text-text-muted leading-relaxed">
          Direct links to official university notifications, examination
          calendars, syllabi, and result portals—paired with an instant SGPA and
          percentage estimator.
        </p>

        {/* University Cards */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-3xl border border-border-main bg-bg-card p-6 sm:p-8">
            <span className="inline-block rounded-lg bg-brand-primary/10 px-3 py-1 text-xs font-extrabold text-brand-ink">
              AKU
            </span>
            <h2 className="mt-3 text-2xl font-extrabold text-text-main">
              Aryabhatta Knowledge University
            </h2>
            <p className="mt-2 text-sm text-text-muted">
              A state-level affiliating university in Bihar overseeing
              undergraduate, postgraduate, and professional degree institutions.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="https://akubihar.ac.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-brand-primary px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-primary/90 transition"
              >
                Official Website &rarr;
              </a>
              <a
                href="https://results.akuexam.net/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-border-main bg-bg-main px-5 py-2.5 text-sm font-bold text-text-main hover:border-brand-primary/50 transition"
              >
                Results Portal
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-border-main bg-bg-card p-6 sm:p-8">
            <span className="inline-block rounded-lg bg-brand-secondary/15 px-3 py-1 text-xs font-extrabold text-brand-secondary">
              BEU
            </span>
            <h2 className="mt-3 text-2xl font-extrabold text-text-main">
              Bihar Engineering University
            </h2>
            <p className="mt-2 text-sm text-text-muted">
              Bihar&apos;s dedicated technical university governing public and
              private engineering institutions offering B.Tech, M.Tech, and
              doctoral programmes.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="https://beu-bih.ac.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-brand-primary px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-primary/90 transition"
              >
                Official Website &rarr;
              </a>
              <a
                href="https://results.beup.ac.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-border-main bg-bg-main px-5 py-2.5 text-sm font-bold text-text-main hover:border-brand-primary/50 transition"
              >
                Results &amp; Syllabus
              </a>
            </div>
          </div>
        </div>

        {/* SGPA / CGPA Calculator */}
        <div className="mt-12 rounded-3xl border border-border-main bg-bg-card p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border-main">
            <div>
              <h2 className="text-2xl font-extrabold text-text-main">
                SGPA / CGPA Calculator
              </h2>
              <p className="text-sm text-text-muted mt-1">
                Enter your subject credits and grade points (out of 10).
              </p>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-right">
                <span className="block text-xs font-bold uppercase text-text-muted">
                  Calculated SGPA
                </span>
                <span className="text-3xl font-extrabold text-brand-ink">
                  {sgpa}
                </span>
              </div>
              <div className="text-right">
                <span className="block text-xs font-bold uppercase text-text-muted">
                  Approx. %
                </span>
                <span className="text-3xl font-extrabold text-brand-success">
                  {percentage}%
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            {subjects.map((sub, i) => (
              <div
                key={i}
                className="grid grid-cols-1 sm:grid-cols-[2fr_1fr_1fr_auto] gap-3 items-center"
              >
                <input
                  type="text"
                  value={sub.name}
                  onChange={(e) => {
                    const next = [...subjects];
                    next[i].name = e.target.value;
                    setSubjects(next);
                  }}
                  className="rounded-xl border border-border-main bg-bg-main px-4 py-2.5 text-sm text-text-main"
                  placeholder="Subject name"
                />
                <input
                  type="number"
                  min="1"
                  max="10"
                  value={sub.credits}
                  onChange={(e) => {
                    const next = [...subjects];
                    next[i].credits = e.target.value;
                    setSubjects(next);
                  }}
                  className="rounded-xl border border-border-main bg-bg-main px-4 py-2.5 text-sm text-text-main"
                  placeholder="Credits"
                />
                <input
                  type="number"
                  min="0"
                  max="10"
                  step="0.5"
                  value={sub.gradePoint}
                  onChange={(e) => {
                    const next = [...subjects];
                    next[i].gradePoint = e.target.value;
                    setSubjects(next);
                  }}
                  className="rounded-xl border border-border-main bg-bg-main px-4 py-2.5 text-sm text-text-main"
                  placeholder="Grade Point (0-10)"
                />
                <button
                  type="button"
                  onClick={() =>
                    setSubjects(subjects.filter((_, idx) => idx !== i))
                  }
                  className="rounded-xl border border-border-main px-3 py-2.5 text-xs font-bold text-red-500 hover:bg-red-500/10 cursor-pointer"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={addSubject}
            className="mt-5 rounded-xl bg-brand-primary px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-primary/90 cursor-pointer"
          >
            + Add Subject
          </button>
        </div>
      </div>
    </main>
  );
}

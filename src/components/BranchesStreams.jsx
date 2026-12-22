"use client";

import React from "react";

const BranchesStreams = () => {
  const technicalCourses = [
    "Computer Science Engineering (CSE)",
    "Civil Engineering",
    "Electrical Engineering",
    "Electronics & Communication Engineering (ECE)",
    "Mechanical Engineering",
    "Information Technology (IT)",
  ];

  const nonTechnicalCourses = [
    "BA — Bachelor of Arts",
    "BSc — Bachelor of Science",
    "BCom — Bachelor of Commerce",
    "Education — Teacher Training",
    "Law — Legal Studies",
  ];

  return (
    <section className="bg-bg-soft border-y border-border-main py-14 sm:py-20">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[60px]">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <div>
            <p className="mb-4 flex items-center gap-3 text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-brand-ink">
              <span className="h-px w-8 bg-brand-ink/60" aria-hidden="true" />
              Branches &amp; streams
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.14] text-text-main">
              Branches &amp; streams <span className="kp-mark">covered.</span>
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed lg:pb-1.5 text-text-muted">
            Technical and non-technical courses for B.Tech, Diploma, and
            graduation streams.
          </p>
        </div>

        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6">
          {/* Technical */}
          <div className="rounded-3xl border border-border-main bg-bg-card p-6 sm:p-8">
            <div className="flex items-center gap-4">
              <span className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-brand-primary text-white">
                <svg
                  className="w-7 h-7"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                  />
                </svg>
              </span>
              <div>
                <h3 className="text-2xl font-extrabold tracking-tight text-text-main">
                  Technical
                </h3>
                <p className="text-sm font-semibold text-brand-ink">
                  B.Tech / Diploma
                </p>
              </div>
            </div>

            <ul className="mt-7 flex flex-wrap gap-2.5">
              {technicalCourses.map((course) => (
                <li
                  key={course}
                  className="inline-flex items-center gap-2 rounded-full border border-border-main bg-bg-main px-4 py-2.5 text-sm font-semibold text-text-main"
                >
                  <svg
                    className="w-4 h-4 flex-shrink-0 text-brand-success"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={3}
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="m4.5 12.75 6 6 9-13.5"
                    />
                  </svg>
                  {course}
                </li>
              ))}
            </ul>
          </div>

          {/* Non-Technical */}
          <div className="rounded-3xl border border-border-main bg-bg-card p-6 sm:p-8">
            <div className="flex items-center gap-4">
              <span className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-brand-secondary text-white">
                <svg
                  className="w-7 h-7"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
              </span>
              <div>
                <h3 className="text-2xl font-extrabold tracking-tight text-text-main">
                  Non-Technical
                </h3>
                <p className="text-sm font-semibold text-brand-ink">
                  Graduation Streams (BA / BSc / BCom)
                </p>
              </div>
            </div>

            <ul className="mt-7 flex flex-wrap gap-2.5">
              {nonTechnicalCourses.map((course) => (
                <li
                  key={course}
                  className="inline-flex items-center gap-2 rounded-full border border-border-main bg-bg-main px-4 py-2.5 text-sm font-semibold text-text-main"
                >
                  <svg
                    className="w-4 h-4 flex-shrink-0 text-brand-success"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={3}
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="m4.5 12.75 6 6 9-13.5"
                    />
                  </svg>
                  {course}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BranchesStreams;

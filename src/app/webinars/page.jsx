import React from "react";
import Link from "next/link";

export default function WebinarsPage() {
  const steps = [
    {
      num: "01",
      title: "Sign Up",
      desc: "Pick an upcoming session from the schedule and book your spot once registration opens.",
    },
    {
      num: "02",
      title: "Participate",
      desc: "Attend the live interactive talk and submit any assigned workshop tasks.",
    },
    {
      num: "03",
      title: "Earn Credentials",
      desc: "Receive a verifiable completion certificate carrying a unique reference ID and scannable QR code.",
    },
  ];

  return (
    <main className="bg-bg-main min-h-screen py-14 sm:py-20">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[60px]">
        <div className="rounded-3xl border border-border-main bg-bg-card p-8 sm:p-12">
          <span className="inline-flex items-center gap-2 rounded-full bg-amber-400/20 text-amber-700 dark:text-amber-300 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider">
            Coming soon
          </span>
          <h1 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-text-main">
            Webinars at <span className="kp-mark">Kp Interns.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-text-muted leading-relaxed">
            Upcoming live workshops and interactive webinars will be published
            right here. You can reserve your seat directly on this page as soon
            as new sessions are announced.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="rounded-xl bg-brand-primary px-6 py-3 text-sm font-bold text-white hover:bg-brand-primary/90 transition-colors"
            >
              Contact us
            </Link>
            <Link
              href="/internship"
              className="rounded-xl border border-border-main bg-bg-main px-6 py-3 text-sm font-bold text-text-main hover:border-brand-primary/50 transition-colors"
            >
              Explore training
            </Link>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((s) => (
            <div
              key={s.num}
              className="rounded-2xl border border-border-main bg-bg-card p-6 sm:p-8"
            >
              <span className="text-3xl font-extrabold text-brand-ink">
                {s.num}
              </span>
              <h2 className="mt-4 text-xl font-bold text-text-main">
                {s.title}
              </h2>
              <p className="mt-2 text-sm text-text-muted leading-relaxed">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

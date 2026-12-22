"use client";

import React from "react";

const Why = () => {
  const features = [
    {
      num: "01",
      variant: "primary",
      title: "In line with UGC and NEP-2020",
      description:
        "Every programme carries 4 academic credits under the CBCS / CCFUP framework and is accepted by universities in Bihar.",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.8}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M13 10V3L4 14h7v7l9-11h-7z"
          />
        </svg>
      ),
    },
    {
      num: "02",
      variant: "default",
      title: "120 hours of training",
      description:
        "Live classes, detailed notes and quizzes, with your progress saved in your student dashboard.",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.8}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 8v4l3 2m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
    },
    {
      num: "03",
      variant: "default",
      title: "Certificates anyone can check",
      description:
        "Each certificate carries its own ID and QR code. Colleges and employers can look it up on our Verify page in seconds and rely on it for credit transfer.",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.8}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 12l2 2 4-4m7 0a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
    },
    {
      num: "04",
      variant: "default",
      title: "Fair, clear fees",
      description:
        "You see the full fee before you pay, and state university students get a reduced rate.",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.8}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
    },
    {
      num: "05",
      variant: "default",
      title: "Fully online",
      description:
        "Join live classes on Google Meet from your phone, and watch the recordings or read the study material whenever it suits you.",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.8}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
      ),
    },
    {
      num: "06",
      variant: "amber",
      title: "A mentor for your subject",
      description:
        "A mentor from your field helps you on WhatsApp and in live sessions whenever you are stuck on a topic or project.",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.8}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
      ),
    },
  ];

  return (
    <section className="bg-bg-main py-14 sm:py-20">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[60px]">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <div>
            <p className="mb-4 flex items-center gap-3 text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-brand-ink">
              <span className="h-px w-8 bg-brand-ink/60" aria-hidden="true" />
              Why Kp Interns
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.14] text-text-main">
              Built around <span className="kp-mark">UG students.</span>
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed lg:pb-1.5 text-text-muted">
            We know how universities here work, so the programme follows your
            semester calendar and what your college asks for.
          </p>
        </div>

        <div className="mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {features.map((item) => {
            const isPrimary = item.variant === "primary";
            const isAmber = item.variant === "amber";

            const cardClass = isPrimary
              ? "lg:col-span-2 bg-brand-primary border-brand-primary text-white"
              : isAmber
              ? "lg:col-span-2 bg-amber-300 border-amber-300 text-indigo-950"
              : "bg-bg-card border-border-main";

            const iconBoxClass = isPrimary
              ? "bg-white/15 text-white"
              : isAmber
              ? "bg-indigo-950 text-amber-300"
              : "bg-brand-primary/10 text-brand-ink";

            const numClass = isPrimary
              ? "text-white/25"
              : isAmber
              ? "text-indigo-950/20"
              : "text-border-main";

            const titleClass = isPrimary
              ? "text-white"
              : isAmber
              ? "text-indigo-950"
              : "text-text-main";

            const descClass = isPrimary
              ? "text-indigo-100"
              : isAmber
              ? "text-indigo-950/80"
              : "text-text-muted";

            return (
              <div
                key={item.num}
                className={`relative flex flex-col rounded-3xl border p-6 sm:p-8 ${cardClass}`}
              >
                <div className="flex items-start justify-between">
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl ${iconBoxClass}`}
                  >
                    {item.icon}
                  </span>
                  <span
                    className={`text-4xl font-extrabold tracking-tight leading-none ${numClass}`}
                  >
                    {item.num}
                  </span>
                </div>

                <h3
                  className={`mt-8 text-xl sm:text-2xl font-bold tracking-tight ${titleClass}`}
                >
                  {item.title}
                </h3>
                <p
                  className={`mt-2.5 text-sm sm:text-[15px] leading-relaxed ${descClass}`}
                >
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Why;

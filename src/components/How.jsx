"use client";

import React from "react";

const How = () => {
  const steps = [
    {
      num: "01",
      title: "Register",
      description:
        "Fill in your details and choose your training domain or course.",
    },
    {
      num: "02",
      title: "Learn & Practice",
      description:
        "Attend live classes, watch video tutorials, and complete practical assignments with expert guidance.",
    },
    {
      num: "03",
      title: "Build Projects",
      description:
        "Work on real industry projects and submit your work for mentor evaluation and feedback.",
    },
    {
      num: "04",
      title: "Get Certified",
      description:
        "Pass the final assessment and download your verifiable certificate with unique ID and QR code.",
    },
  ];

  return (
    <section className="bg-bg-main py-14 sm:py-20">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[60px]">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <div>
            <p className="mb-4 flex items-center gap-3 text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-brand-ink">
              <span className="h-px w-8 bg-brand-ink/60" aria-hidden="true" />
              Simple process
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.14] text-text-main">
              How it <span className="kp-mark">works.</span>
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed lg:pb-1.5 text-text-muted">
            Sign up, learn, build projects and get certified: four steps that
            move your career forward.
          </p>
        </div>

        <ol className="mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
          {steps.map((step) => (
            <li
              key={step.num}
              className="relative border-t-4 border-brand-primary pt-6"
            >
              <span
                className="absolute -top-[10px] left-0 h-4 w-4 rounded-full bg-brand-primary ring-4 ring-bg-main"
                aria-hidden="true"
              />
              <p className="text-6xl sm:text-7xl font-extrabold tracking-tighter leading-none text-brand-ink">
                {step.num}
              </p>
              <h3 className="mt-5 text-xl sm:text-2xl font-bold tracking-tight text-text-main">
                {step.title}
              </h3>
              <p className="mt-2 text-sm sm:text-[15px] text-text-muted leading-relaxed">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default How;

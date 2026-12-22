"use client";

import React, { useState } from "react";
import Link from "next/link";

const Question = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: "What is Kp Interns?",
      a: "Kp Interns is India's leading learning and compliance platform designed specifically for undergraduate and diploma students. We provide AICTE-registered and UGC-compliant virtual internships and skill-training courses structured under the NEP-2020 Choice Based Credit System (CBCS) to help you gain professional competence and transfer academic credits.",
    },
    {
      q: "How do the training programmes work?",
      a: "Once you register and enroll in a program, you receive your official Offer Letter and full access to your student dashboard. You complete structured modules, submit practical assignments, attend live mentorship sessions, and take the final assessment to earn your verifiable certificate.",
    },
    {
      q: "Are the certificates valid for university credit transfer?",
      a: "Yes. Our 120-hour training and internship programs are structured around AICTE and UGC NEP-2020 guidelines, and every certificate includes a unique verification ID and QR code that your college or employer can verify online.",
    },
    {
      q: "Which branches and streams are supported?",
      a: "We offer dedicated programs for both Technical (B.Tech & Diploma in CSE, Civil, Electrical, ECE, Mechanical, IT) and Non-Technical graduation streams (BA, BSc, BCom, BBA, Education, and Law).",
    },
    {
      q: "How can colleges or employers verify my certificate?",
      a: "Anyone can visit our Verify page and enter your Certificate ID or scan the QR code printed on your certificate or offer letter to view your verified record.",
    },
  ];

  return (
    <section className="bg-bg-main py-14 sm:py-20">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[60px]">
        <div className="text-center">
          <p className="flex items-center gap-3 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-brand-ink mb-4 justify-center">
            <span className="h-px w-8 bg-brand-ink/60" aria-hidden="true" />
            FAQs
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.14] text-text-main">
            Guided by expertise,{" "}
            <span className="kp-mark">driven by success.</span>
          </h2>
        </div>

        <div className="mt-10 sm:mt-14 mx-auto max-w-4xl space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const num = String(idx + 1).padStart(2, "0");
            return (
              <div
                key={faq.q}
                className={`rounded-2xl border bg-bg-card transition-colors ${
                  isOpen ? "border-brand-primary/40" : "border-border-main"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full flex items-center gap-4 sm:gap-6 px-5 sm:px-7 py-5 text-left cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-extrabold text-brand-ink">
                    {num}
                  </span>
                  <span className="flex-1 text-base sm:text-lg font-bold text-text-main">
                    {faq.q}
                  </span>
                  <span
                    className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full transition-colors ${
                      isOpen
                        ? "bg-brand-primary text-white"
                        : "bg-brand-primary/10 text-brand-ink"
                    }`}
                  >
                    <svg
                      className={`w-4 h-4 transition-transform duration-300 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 4.5v15m7.5-7.5h-15"
                      />
                    </svg>
                  </span>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="px-5 sm:px-7 pb-6 sm:pl-[4.25rem] text-sm sm:text-base text-text-muted leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Banner */}
        <div className="relative overflow-hidden mt-12 sm:mt-16 rounded-[28px] bg-[#3730a3] px-6 py-10 sm:px-12 sm:py-14 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div
            className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-white/10"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute right-40 -bottom-28 h-56 w-56 rounded-full bg-amber-300/20"
            aria-hidden="true"
          />
          <div className="relative max-w-2xl">
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight text-white">
              Ready to fulfill your internship credits and{" "}
              <span className="text-amber-300">up-skill?</span>
            </h3>
            <p className="mt-3 text-sm sm:text-base text-indigo-100 leading-relaxed">
              Join thousands of students who are already learning, growing, and
              getting certified with us.
            </p>
          </div>
          <div className="relative flex flex-col sm:flex-row gap-3 flex-shrink-0">
            <Link
              href="/internship"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 px-7 py-4 text-sm sm:text-base font-extrabold text-indigo-950 shadow-lg shadow-black/20 hover:bg-amber-300 transition-colors"
            >
              Start Training Today
              <svg
                className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                />
              </svg>
            </Link>
            <Link
              href="/courses"
              className="inline-flex items-center justify-center rounded-xl border-2 border-white/60 px-7 py-4 text-sm sm:text-base font-bold text-white hover:bg-white/10 transition-colors"
            >
              Start Course
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Question;

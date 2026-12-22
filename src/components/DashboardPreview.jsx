"use client";

import React, { useState } from "react";
import Image from "next/image";

const DashboardPreview = () => {
  const [activeTab, setActiveTab] = useState(0);

  const previews = [
    {
      label: "Student Dashboard",
      title: "Access lectures, tracks & quizzes",
      badge: "Student Panel",
      heading: "Your Personal Skill Dashboard",
      description:
        "Access your personalized workspace to watch class recordings, take evaluations, submit assessments, and check your credit status.",
      bullets: [
        "View active batch stats and profile info.",
        "Direct link to recordings of past live classes.",
        "Real-time attendance & grade records.",
        "Self-paced assignments and progress tracking.",
      ],
      image: "/format/demo-student-dashboard.png",
      alt: "Student Profile Dashboard Format",
    },
    {
      label: "Offer Letter",
      title: "Official enrollment confirmation",
      badge: "Official Document",
      heading: "Instant Internship Offer Letter",
      description:
        "Receive a verifiable digital offer letter immediately upon enrollment, formatted for college and university submission.",
      bullets: [
        "Includes official student registration & batch details.",
        "Unique document ID with QR verification.",
        "Ready to print or submit to your college TPO.",
        "Downloadable anytime from your dashboard.",
      ],
      image: "/format/acceptance letter.png",
      alt: "Offer Letter Format",
    },
    {
      label: "Verifiable Certificate",
      title: "NEP-2020 Credit Framework",
      badge: "Credit Transfer",
      heading: "NEP-2020 Compliant Certificate",
      description:
        "Earn an industry-recognized completion certificate carrying 4 academic credits under CBCS / CCFUP guidelines.",
      bullets: [
        "Displays verified 120-hour training completion.",
        "Unique Certificate ID & scannable QR code.",
        "Accepted across Bihar & Indian state universities.",
        "Backed by ISO 9001:2015 & MSME registration.",
      ],
      image: "/format/certificate_format.png",
      alt: "Verifiable Certificate Format",
    },
    {
      label: "Verification Portal",
      title: "Online credential checking",
      badge: "Instant Lookup",
      heading: "Public Certificate Verification",
      description:
        "Colleges, faculty, and recruiters can verify any student certificate or offer letter in seconds using our public portal.",
      bullets: [
        "Search by Certificate ID, email, or phone number.",
        "Displays student name, domain, and completion dates.",
        "Tamper-proof database record lookup.",
        "Zero-login public verification access.",
      ],
      image: "/format/verify section.png",
      alt: "Verification Portal Preview",
    },
    {
      label: "Detailed Content Support",
      title: "Class notes, syllabus & guidelines",
      badge: "Study Material",
      heading: "Structured Syllabus & Notes",
      description:
        "Follow week-by-week modules with curated PDFs, video lectures, project briefs, and evaluation rubrics.",
      bullets: [
        "Module-wise notes and reference guides.",
        "Practical project tasks with clear deliverables.",
        "Integrated quizzes and assignment uploads.",
        "Downloadable final internship project report.",
      ],
      image: "/format/detailded instrsnhip.png",
      alt: "Detailed Content Support Preview",
    },
    {
      label: "24*7 Help & Support",
      title: "Mentorship & quick ticket resolution",
      badge: "Student Support",
      heading: "Dedicated Mentor & Helpdesk",
      description:
        "Get timely help from subject mentors and our support team whenever you need guidance on classes or documentation.",
      bullets: [
        "Direct WhatsApp & live doubt-clearing support.",
        "Fast resolution for profile or certificate edits.",
        "Guidance on college credit-transfer paperwork.",
        "Dedicated support for college & cybercafe partners.",
      ],
      image: "/format/support.png",
      alt: "Help and Support Preview",
    },
  ];

  const current = previews[activeTab];

  return (
    <section className="relative overflow-hidden bg-[#1e1b4b] py-14 sm:py-20">
      <div
        className="pointer-events-none absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-indigo-500/25 blur-3xl"
        aria-hidden="true"
      />

      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[60px] relative">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <div>
            <p className="mb-4 flex items-center gap-3 text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-amber-300">
              <span className="h-px w-8 bg-amber-300/70" aria-hidden="true" />
              Product walkthrough
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.14] text-white">
              See the <span className="text-amber-300">learning experience.</span>
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed lg:pb-1.5 text-indigo-100/80">
            Explore the advanced digital dashboard features designed to help you
            study, practice, and secure certified credits.
          </p>
        </div>

        {/* Pill Tabs */}
        <div className="mt-8 sm:mt-10 -mx-4 px-4 sm:mx-0 sm:px-0 flex gap-2.5 overflow-x-auto scrollbar-hide sm:flex-wrap">
          {previews.map((item, idx) => (
            <button
              key={item.label}
              type="button"
              title={item.title}
              onClick={() => setActiveTab(idx)}
              className={`flex-shrink-0 rounded-full px-5 py-2.5 text-sm font-bold transition-colors cursor-pointer ${
                activeTab === idx
                  ? "bg-amber-400 text-indigo-950"
                  : "border border-white/20 text-white/80 hover:bg-white/10 hover:text-white"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* 2-Column Content + Framed Browser Preview */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-8 lg:gap-14 items-center">
          <div>
            <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-300">
              {current.badge}
            </span>
            <h3 className="mt-4 text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              {current.heading}
            </h3>
            <p className="mt-3 text-sm sm:text-base text-indigo-100/85 leading-relaxed">
              {current.description}
            </p>
            <ul className="mt-6 space-y-3">
              {current.bullets.map((b) => (
                <li
                  key={b}
                  className="flex items-start gap-3 text-sm sm:text-[15px] text-white"
                >
                  <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-amber-400 text-indigo-950">
                    <svg
                      className="w-3.5 h-3.5"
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
                  </span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-white p-2 shadow-2xl shadow-black/40 ring-1 ring-white/20">
            <div className="flex items-center gap-1.5 px-2 pb-2 pt-1">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
            </div>
            <Image
              src={current.image}
              alt={current.alt}
              width={1920}
              height={1080}
              className="w-full h-auto object-contain rounded-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default DashboardPreview;

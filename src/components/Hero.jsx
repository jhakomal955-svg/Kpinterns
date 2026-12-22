"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

const Hero = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const checkLogin = () => {
      const token = localStorage.getItem("userToken");
      setIsLoggedIn(!!token);
    };
    checkLogin();
    window.addEventListener("user-login-change", checkLogin);
    return () => window.removeEventListener("user-login-change", checkLogin);
  }, []);

  const approvals = [
    { label: "UGC Compliant", image: "/ugc.jpg" },
    { label: "AICTE Registered", image: "/Aicte.png" },
    { label: "ISO 9001:2015", image: "/iso.png" },
    { label: "MSME Registered", image: "/msme.png" },
    { label: "MCA Registered", image: "/mca.png" },
  ];

  const stats = [
    { value: "14,100+", label: "Verified documents issued" },
    { value: "3 lakh+", label: "Learning hours delivered" },
    { value: "140+", label: "Colleges reached" },
  ];

  return (
    <section className="bg-bg-main">
      {/* Deep Indigo Hero Banner */}
      <div className="relative overflow-hidden bg-[#3730a3] text-white">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(760px 520px at 85% 15%, rgba(129, 140, 248, 0.55), transparent 70%), radial-gradient(620px 460px at 0% 100%, rgba(30, 27, 75, 0.9), transparent 70%)",
          }}
          aria-hidden="true"
        />

        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[60px] relative grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] gap-8 lg:gap-12 items-end pt-10 sm:pt-14 lg:pt-16">
          {/* Left Column */}
          <div className="lg:pb-36 lg:self-center">
            <p className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-white">
              <span className="h-2 w-2 rounded-full bg-amber-300" aria-hidden="true" />
              AICTE &amp; UGC compliant programs
            </p>

            <h1 className="mt-6 text-4xl sm:text-5xl xl:text-[62px] font-extrabold tracking-tight leading-[1.08] text-white">
              India&apos;s leading internship and courses platform{" "}
              <span className="text-amber-300">for UG students.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base sm:text-lg text-indigo-100 leading-relaxed">
              Hands-on training and internship projects that follow AICTE and UGC
              guidelines. We provide structured programs for technical and
              non-technical students across India.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Link
                href={isLoggedIn ? "/profile" : "/register-process"}
                className="group inline-flex items-center justify-center gap-3 rounded-xl bg-amber-400 px-7 py-4 text-sm sm:text-base font-extrabold text-indigo-950 shadow-lg shadow-black/20 hover:bg-amber-300 hover:-translate-y-0.5 transition-all"
              >
                {isLoggedIn ? "Go to dashboard" : "Register for training"}
                <svg
                  className="w-5 h-5 group-hover:translate-x-1 transition-transform"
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
                className="group inline-flex items-center justify-center gap-2 rounded-xl border-2 border-white/50 px-7 py-4 text-sm sm:text-base font-bold text-white hover:bg-white/10 transition-colors"
              >
                Explore courses
                <svg
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                  />
                </svg>
              </Link>
            </div>

            <ul
              className="mt-6 flex flex-wrap gap-2"
              aria-label="Registrations and approvals"
            >
              {approvals.map((item) => (
                <li
                  key={item.label}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 py-1 pl-1 pr-3 text-[11px] sm:text-xs font-semibold text-white"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white p-0.5 overflow-hidden">
                    <Image
                      src={item.image}
                      alt=""
                      width={20}
                      height={20}
                      className="h-5 w-5 object-contain"
                    />
                  </span>
                  {item.label}
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column */}
          <div className="relative mx-auto w-full max-w-[560px] pb-16 sm:pb-20 lg:pb-24">
            <div
              className="absolute left-1/2 top-[8%] h-[84%] aspect-square -translate-x-1/2 rounded-full bg-white/10 ring-1 ring-white/15"
              aria-hidden="true"
            />
            <Image
              src="/banner.png"
              alt="A student holding notebooks"
              width={550}
              height={550}
              priority
              className="relative mx-auto w-full h-auto"
            />

            {/* Floating badge 1 */}
            <div className="absolute left-0 sm:-left-6 top-[14%] flex items-center gap-3 whitespace-nowrap rounded-2xl bg-white px-4 py-3 text-indigo-950 shadow-xl shadow-black/20">
              <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-brand-primary text-white">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 8v4l3 2m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </span>
              <span>
                <span className="block text-sm font-bold">120-hour programme</span>
                <span className="block text-xs text-slate-500 mt-0.5">
                  Training, projects, assessment
                </span>
              </span>
            </div>

            {/* Floating badge 2 */}
            <div className="hidden sm:flex absolute -right-4 top-[52%] items-center gap-3 whitespace-nowrap rounded-2xl bg-white px-4 py-3 text-indigo-950 shadow-xl shadow-black/20">
              <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-brand-success text-white">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </span>
              <span>
                <span className="block text-sm font-bold">
                  Verifiable certificate
                </span>
                <span className="block text-xs text-slate-500 mt-0.5">
                  Unique ID and QR code
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Overlapping Stats Bar */}
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[60px] relative z-10 -mt-14 sm:-mt-16">
        <dl className="grid grid-cols-3 divide-x divide-border-main rounded-3xl border border-border-main bg-bg-card shadow-xl shadow-indigo-950/10">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="px-3 py-6 sm:px-8 sm:py-8 text-center"
            >
              <dd className="text-2xl sm:text-5xl font-extrabold tracking-tight text-brand-ink">
                {stat.value}
              </dd>
              <dt className="mt-1.5 text-[11px] sm:text-base font-medium text-text-muted">
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default Hero;

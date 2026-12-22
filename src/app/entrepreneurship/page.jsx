"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

export default function EntrepreneurshipPage() {
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/internship")
      .then((r) => r.json())
      .then((d) => {
        if (d.success && Array.isArray(d.data)) {
          const filtered = d.data.filter(
            (i) =>
              (i.title?.toLowerCase().includes("matlab") && i.duration === "4 Weeks") ||
              i.domain?.toLowerCase().includes("entrepreneur") ||
              i.tags?.some((t) => t.toLowerCase().includes("entrepreneur"))
          );
          setPrograms(filtered.length > 0 ? filtered : d.data.slice(0, 3));
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="bg-bg-main min-h-screen py-14 sm:py-20">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[60px]">
        <div className="max-w-3xl">
          <p className="flex items-center gap-3 text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-brand-ink mb-4">
            <span className="h-px w-8 bg-brand-ink/60" aria-hidden="true" />
            Entrepreneurship
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-text-main">
            Entrepreneurship at <span className="kp-mark">Kp Interns.</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-text-muted leading-relaxed">
            Choose a programme, register, take part and receive your certificate.
          </p>
        </div>

        {loading ? (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-72 rounded-2xl border border-border-main bg-bg-card animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {programs.map((item) => (
              <div
                key={item._id}
                className="flex flex-col rounded-2xl border border-border-main bg-bg-card overflow-hidden hover:border-brand-primary/50 hover:shadow-lg transition-all"
              >
                <div className="bg-gradient-to-br from-[#3730a3] to-brand-primary p-6 text-white">
                  <div className="flex items-center justify-between gap-2 text-xs font-bold">
                    <span className="rounded-full bg-white/15 px-3 py-1">
                      {item.mode || "Online"}
                    </span>
                    <span className="rounded-full bg-amber-400 text-indigo-950 px-3 py-1 font-extrabold">
                      {item.domain || "Entrepreneurship"}
                    </span>
                  </div>
                  <h2 className="mt-4 text-xl font-extrabold leading-snug">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-xs text-indigo-200">
                    {item.company || "Kpinterns"} ·{" "}
                    {Array.isArray(item.degree)
                      ? item.degree.join(", ")
                      : item.degree}
                  </p>
                </div>

                <div className="flex-1 p-6 flex flex-col justify-between gap-5">
                  <p className="text-sm text-text-muted leading-relaxed line-clamp-4">
                    {item.description || item.shortDescription}
                  </p>

                  <div className="pt-4 border-t border-border-main flex items-center justify-between gap-4">
                    <div className="flex gap-5">
                      <div>
                        <span className="block text-[11px] uppercase font-bold text-text-muted">
                          Fee
                        </span>
                        <span className="text-base font-extrabold text-text-main">
                          ₹{item.RegistrationFee?.amount ?? 799}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[11px] uppercase font-bold text-text-muted">
                          Duration
                        </span>
                        <span className="text-base font-extrabold text-text-main">
                          {item.duration || "4 Weeks"}
                        </span>
                      </div>
                    </div>

                    <Link
                      href={`/internship/${item._id}`}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-brand-primary px-4 py-2.5 text-sm font-bold text-white hover:bg-brand-primary/90 transition-colors"
                    >
                      View Details &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

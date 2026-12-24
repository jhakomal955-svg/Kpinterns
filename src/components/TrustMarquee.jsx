"use client";

import React from "react";
import Image from "next/image";

const TrustMarquee = () => {
  const recognitions = [
    {
      name: "UGC Compliant",
      detail: "Academic Credit Framework",
      image: "/ugc.jpg",
    },
    {
      name: "AICTE Registered",
      detail: "Technical Course Regulated",
      image: "/aicte.png",
    },
    {
      name: "ISO 9001:2015",
      detail: "Certified Quality System",
      image: "/iso.png",
    },
    {
      name: "MSME Registered",
      detail: "Govt of India Enterprise",
      image: "/msme.png",
    },
    {
      name: "MCA Registered",
      detail: "Ministry of Corporate Affairs",
      image: "/mca.png",
    },
  ];

  return (
    <section className="bg-bg-main pt-12 sm:pt-16 pb-12 sm:pb-16 overflow-hidden">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[60px]">
        <p className="flex items-center gap-3 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-brand-ink justify-center text-center">
          <span
            className="h-px w-8 bg-brand-ink/60 hidden sm:block"
            aria-hidden="true"
          />
          Academic compatibility &amp; recognition
        </p>

        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {recognitions.map((item) => (
            <div
              key={item.name}
              className="flex flex-col items-center text-center rounded-2xl border border-border-main bg-bg-card px-4 py-6 last:col-span-2 sm:last:col-span-1 hover:border-brand-primary/40 transition-colors"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white p-2 border border-border-main/50 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  width={56}
                  height={56}
                  className="h-12 w-12 object-contain"
                />
              </span>
              <span className="mt-4 text-sm sm:text-base font-bold text-text-main">
                {item.name}
              </span>
              <span className="mt-0.5 text-xs text-text-muted">
                {item.detail}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustMarquee;

"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

const SampleCertificate = () => {
  return (
    <section className="bg-bg-main py-14 sm:py-20">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[60px] grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-8 lg:gap-14 items-center">
        <div>
          <p className="flex items-center gap-3 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-brand-ink mb-4">
            <span className="h-px w-8 bg-brand-ink/60" aria-hidden="true" />
            Your certificate
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-text-main">
            See what you receive
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-text-muted">
            Every certificate has a unique ID and QR code. Anyone can check it
            on our verify page.
          </p>
          <Link
            href="/verify"
            className="group mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-primary px-6 py-3 text-sm font-semibold text-white hover:bg-brand-primary/90 transition-colors"
          >
            Verify a certificate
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

        <figure className="mx-auto w-full max-w-[640px]">
          <div className="rounded-2xl border border-border-main bg-white p-2 sm:p-3 shadow-xl shadow-indigo-950/10">
            <Image
              src="/sample-certificate.png"
              alt="Sample certificate with unique ID and QR code"
              width={1170}
              height={827}
              className="h-auto w-full rounded-lg"
            />
          </div>
        </figure>
      </div>
    </section>
  );
};

export default SampleCertificate;

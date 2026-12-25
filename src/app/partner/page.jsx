import React from "react";
import Link from "next/link";

export default function PartnerPage() {
  const steps = [
    { num: "01", title: "Select Your Role", desc: "Review whether the College Partner or Cybercafe Partner programme best matches your institution." },
    { num: "02", title: "Create Your Profile", desc: "Confirm your email address, choose your partner category, and submit your onboarding details." },
    { num: "03", title: "Account Verification", desc: "Our team reviews your submission and activates dashboard access once verified." },
    { num: "04", title: "Manage Enrolments", desc: "Log in to your partner portal to enrol learners, monitor progress, and export records anytime." },
  ];

  return (
    <main className="bg-bg-main min-h-screen py-14 sm:py-20">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[60px]">
        <p className="flex items-center gap-3 text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-brand-ink mb-4">
          <span className="h-px w-8 bg-brand-ink/60" aria-hidden="true" />
          Partner with us
        </p>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-text-main">
          Bring your students to KpInterns,{" "}
          <span className="kp-mark">together.</span>
        </h1>
        <p className="mt-4 max-w-2xl text-base sm:text-lg text-text-muted leading-relaxed">
          Educational institutions and local service centres can collaborate
          with us via a dedicated partner portal—enrol learners, monitor their
          status, and export student records from a single dashboard.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/admin/auth/register"
            className="rounded-xl bg-brand-primary px-6 py-3.5 text-sm font-bold text-white hover:bg-brand-primary/90 transition"
          >
            Sign up as a partner
          </Link>
          <Link
            href="/admin/auth/login"
            className="rounded-xl border border-border-main bg-bg-card px-6 py-3.5 text-sm font-bold text-text-main hover:border-brand-primary/50 transition"
          >
            Partner sign in
          </Link>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-3xl border border-border-main bg-bg-card p-7 sm:p-9">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-ink">
              For colleges
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-text-main">
              College partners
            </h2>
            <p className="mt-2 text-sm text-text-muted">
              Built for universities and colleges coordinating batch-wide
              industrial training and academic internship credits.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-text-main">
              <li>✓ Import your student roster once to auto-populate academic profiles</li>
              <li>✓ View, update, and export enrolled learner records effortlessly</li>
              <li>✓ Confirm completed cohorts and raise certificate correction requests</li>
            </ul>
            <Link
              href="/admin/auth/college-admin"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-brand-primary"
            >
              College Partner Login &rarr;
            </Link>
          </div>

          <div className="rounded-3xl border border-border-main bg-bg-card p-7 sm:p-9">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-ink">
              For cybercafes
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-text-main">
              Cybercafe partners
            </h2>
            <p className="mt-2 text-sm text-text-muted">
              Tailored for cybercafes and facilitation centres assisting walk-in
              students with their programme applications.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-text-main">
              <li>✓ Submit student registrations directly from your partner workspace</li>
              <li>✓ Automatically track every learner you have enrolled in one list</li>
              <li>✓ Filter, update, and download student records whenever needed</li>
            </ul>
            <Link
              href="/admin/auth/cybercafe-partner"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-brand-primary"
            >
              Cybercafe Partner Login &rarr;
            </Link>
          </div>
        </div>

        <div className="mt-14">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-text-main">
            How it <span className="kp-mark">works.</span>
          </h2>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s) => (
              <div
                key={s.num}
                className="rounded-2xl border border-border-main bg-bg-card p-6"
              >
                <span className="text-3xl font-extrabold text-brand-ink">
                  {s.num}
                </span>
                <h3 className="mt-3 text-lg font-bold text-text-main">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm text-text-muted leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}

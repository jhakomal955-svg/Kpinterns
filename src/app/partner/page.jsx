import React from "react";
import Link from "next/link";

export default function PartnerPage() {
  const steps = [
    { num: "01", title: "Choose your type", desc: "Read the page for colleges or for cybercafes and check that it fits you." },
    { num: "02", title: "Sign up", desc: "Verify your email, pick College Partner or Cybercafe Partner and send the form." },
    { num: "03", title: "We check and approve", desc: "Our team checks your details. You can sign in once your account is approved." },
    { num: "04", title: "Start working", desc: "Sign in to your partner panel to register students, see your list and download it." },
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
          Colleges and cybercafes can work with us through a partner account:
          register students, keep track of them and download their details in
          one place.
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
              For a college that sends its students to KpInterns for training
              and internship credits.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-text-main">
              <li>✓ Upload your student list once; academic details fill in for them</li>
              <li>✓ See, edit and download your students&apos; details</li>
              <li>✓ Mark a finished batch as complete and request corrected certificates</li>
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
              For a cybercafe or service centre that fills in registration forms
              for students who walk in.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-text-main">
              <li>✓ Register students from your own partner account</li>
              <li>✓ Every student you register is added to your list</li>
              <li>✓ Search, edit and download your students&apos; details</li>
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

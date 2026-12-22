"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

function EligibleDepartmentsText({ department }) {
  const [expanded, setExpanded] = useState(false);
  const depts = Array.isArray(department)
    ? department
    : [department].filter(Boolean);
  if (depts.length === 0) return null;

  if (depts.length <= 2) {
    return (
      <span
        className="text-xs font-medium text-text-muted block truncate"
        title={depts.join(", ")}
      >
        {depts.join(", ")}
      </span>
    );
  }

  const visibleDepts = expanded ? depts : depts.slice(0, 2);
  const remainingCount = depts.length - 2;

  return (
    <div className="text-xs font-medium text-text-muted">
      <span>{visibleDepts.join(", ")}</span>
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setExpanded(!expanded);
        }}
        className="ml-1.5 text-brand-ink font-bold hover:underline cursor-pointer"
      >
        {expanded ? "Show less" : `+${remainingCount} more`}
      </button>
    </div>
  );
}

const FeaturedSpotlight = () => {
  const [activeTab, setActiveTab] = useState("internships");
  const [courses, setCourses] = useState([]);
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    const userJson = localStorage.getItem("userData");
    if (userJson) {
      try {
        setUserData(JSON.parse(userJson));
      } catch (e) {
        console.error("Error parsing user data in spotlight:", e);
      }
    }
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [courseRes, internRes] = await Promise.all([
          fetch("/api/course"),
          fetch("/api/internship"),
        ]);

        if (courseRes.ok) {
          const courseData = await courseRes.json();
          if (courseData.success && Array.isArray(courseData.data)) {
            setCourses(
              courseData.data
                .filter((c) => c.status === "Published")
                .slice(0, 3)
            );
          }
        }

        if (internRes.ok) {
          const internData = await internRes.json();
          if (internData.success && Array.isArray(internData.data)) {
            setInternships(
              internData.data
                .filter((i) => i.status === "Active" || i.status === "Published")
                .slice(0, 3)
            );
          }
        }
      } catch (err) {
        console.error("Error fetching homepage spotlight data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const isCourseEnrolled = (courseId) =>
    Boolean(
      userData?.ActiveCources?.some(
        (c) => (c.course?._id || c.course)?.toString() === courseId?.toString()
      )
    );

  const isInternshipEnrolled = (internshipId) =>
    Boolean(
      userData?.ActiveInternship?.some(
        (i) =>
          (i.internship?._id || i.internship)?.toString() ===
          internshipId?.toString()
      )
    );

  return (
    <section className="bg-bg-main py-14 sm:py-20">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[60px]">
        {/* Header */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <div>
            <p className="mb-4 flex items-center gap-3 text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-brand-ink">
              <span className="h-px w-8 bg-brand-ink/60" aria-hidden="true" />
              Spotlight programs
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.14] text-text-main">
              Explore our <span className="kp-mark">trending paths.</span>
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed lg:pb-1.5 text-text-muted">
            Jumpstart your compliance credit tracking or learn high-income
            skills directly from industry professionals.
          </p>
        </div>

        {/* Toggle + Explore link */}
        <div className="mt-8 sm:mt-10 flex items-center justify-between gap-6">
          <div className="inline-flex rounded-2xl border border-border-main bg-bg-card p-1.5 shadow-sm">
            <button
              type="button"
              onClick={() => setActiveTab("internships")}
              className={`rounded-xl px-5 sm:px-7 py-2.5 text-sm sm:text-base font-bold transition-all cursor-pointer ${
                activeTab === "internships"
                  ? "bg-brand-primary text-white shadow-md shadow-brand-primary/30"
                  : "text-text-muted hover:text-text-main"
              }`}
            >
              Training
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("courses")}
              className={`rounded-xl px-5 sm:px-7 py-2.5 text-sm sm:text-base font-bold transition-all cursor-pointer ${
                activeTab === "courses"
                  ? "bg-brand-primary text-white shadow-md shadow-brand-primary/30"
                  : "text-text-muted hover:text-text-main"
              }`}
            >
              Courses
            </button>
          </div>

          <Link
            href={activeTab === "internships" ? "/internship" : "/courses"}
            className="group hidden sm:inline-flex items-center gap-2 text-sm font-bold text-brand-ink"
          >
            Explore all {activeTab === "internships" ? "internships" : "courses"}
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

        {/* Cards */}
        {loading ? (
          <div className="mt-8 flex items-stretch overflow-x-auto snap-x snap-mandatory gap-5 pb-4 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6 md:pb-0 scrollbar-hide">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                aria-hidden="true"
                className="flex-shrink-0 w-[290px] sm:w-[330px] md:w-auto snap-center rounded-2xl border border-border-main bg-bg-card overflow-hidden animate-pulse"
              >
                <div className="aspect-[16/9] bg-bg-soft border-b border-border-main" />
                <div className="p-5 sm:p-6 space-y-3">
                  <div className="h-3 w-1/3 rounded bg-bg-soft" />
                  <div className="h-5 w-2/3 rounded bg-bg-soft" />
                  <div className="h-3 w-1/2 rounded bg-bg-soft" />
                </div>
              </div>
            ))}
          </div>
        ) : activeTab === "internships" ? (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {internships.map((item) => {
              const enrolled = isInternshipEnrolled(item._id);
              const fee = item.RegistrationFee?.amount ?? 499;
              return (
                <div
                  key={item._id}
                  className="group flex flex-col rounded-2xl border border-border-main bg-bg-card overflow-hidden hover:border-brand-primary/50 hover:shadow-lg transition-all"
                >
                  <div className="relative aspect-[16/9] bg-gradient-to-br from-[#3730a3] to-brand-primary overflow-hidden border-b border-border-main">
                    {item.thumbnail ? (
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="h-full w-full p-6 flex flex-col justify-between text-white">
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-bold">
                            {item.domain || "Training"}
                          </span>
                          <span className="rounded-full bg-amber-400 px-3 py-1 text-xs font-extrabold text-indigo-950">
                            {item.duration || "4 Weeks"}
                          </span>
                        </div>
                        <h3 className="text-lg font-extrabold leading-snug line-clamp-2">
                          {item.title}
                        </h3>
                      </div>
                    )}
                  </div>

                  <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2 text-xs font-bold text-brand-ink">
                        <span>{item.domain || "Training"}</span>
                        <span className="rounded-full bg-brand-primary/10 px-2.5 py-0.5">
                          {item.duration || "4 Weeks"}
                        </span>
                      </div>
                      <h3 className="text-lg font-extrabold text-text-main leading-snug line-clamp-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-text-muted line-clamp-2 leading-relaxed">
                        {item.shortDescription || item.description}
                      </p>
                      <EligibleDepartmentsText department={item.department} />
                    </div>

                    <div className="pt-4 border-t border-border-main flex items-center justify-between gap-3">
                      <div>
                        <span className="text-xs text-text-muted block">
                          Registration Fee
                        </span>
                        <span className="text-lg font-extrabold text-text-main">
                          ₹{fee}
                        </span>
                      </div>
                      <Link
                        href={`/internship/${item._id}`}
                        className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors ${
                          enrolled
                            ? "bg-brand-success text-white hover:bg-brand-success/90"
                            : "bg-brand-primary text-white hover:bg-brand-primary/90"
                        }`}
                      >
                        {enrolled ? "Continue" : "View details"}
                        <span aria-hidden="true">&rarr;</span>
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => {
              const enrolled = isCourseEnrolled(course._id);
              return (
                <div
                  key={course._id}
                  className="group flex flex-col rounded-2xl border border-border-main bg-bg-card overflow-hidden hover:border-brand-primary/50 hover:shadow-lg transition-all"
                >
                  <div className="relative aspect-[16/9] bg-gradient-to-br from-[#1e1b4b] to-brand-primary overflow-hidden border-b border-border-main">
                    {course.thumbnail ? (
                      <img
                        src={course.thumbnail}
                        alt={course.title}
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="h-full w-full p-6 flex flex-col justify-between text-white">
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-bold">
                            {course.department || "Technical"}
                          </span>
                          <span className="rounded-full bg-amber-400 px-3 py-1 text-xs font-extrabold text-indigo-950">
                            {course.difficultyLevel || "Beginner"}
                          </span>
                        </div>
                        <h3 className="text-lg font-extrabold leading-snug line-clamp-2">
                          {course.title}
                        </h3>
                      </div>
                    )}
                  </div>

                  <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2 text-xs font-bold text-brand-ink">
                        <span>{course.department || "Technical"}</span>
                        <span className="rounded-full bg-brand-primary/10 px-2.5 py-0.5">
                          {course.difficultyLevel || "Beginner"}
                        </span>
                      </div>
                      <h3 className="text-lg font-extrabold text-text-main leading-snug line-clamp-2">
                        {course.title}
                      </h3>
                      <p className="text-sm text-text-muted line-clamp-2 leading-relaxed">
                        {course.shortDescription || course.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-border-main flex items-center justify-between gap-3">
                      <div>
                        <span className="text-xs text-text-muted block">
                          Course Fee
                        </span>
                        <span className="text-lg font-extrabold text-text-main">
                          {course.isFree || course.price === 0
                            ? "Free"
                            : `₹${course.price}`}
                        </span>
                      </div>
                      <Link
                        href={`/courses/${course._id}`}
                        className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors ${
                          enrolled
                            ? "bg-brand-success text-white hover:bg-brand-success/90"
                            : "bg-brand-primary text-white hover:bg-brand-primary/90"
                        }`}
                      >
                        {enrolled ? "Continue" : "Enroll now"}
                        <span aria-hidden="true">&rarr;</span>
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedSpotlight;

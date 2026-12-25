/**
 * Builds an internal dynamic cover image URL for an internship or course based on its metadata.
 * Ensures no third-party cover links are ever used.
 */
export function buildInternshipCoverUrl(internship = {}) {
  const params = new URLSearchParams();
  if (internship.title) params.set("title", String(internship.title));
  if (internship.domain) params.set("domain", String(internship.domain));
  if (internship.mode) params.set("mode", String(internship.mode));
  if (internship.duration) params.set("duration", String(internship.duration));
  return `/api/internship-cover?${params.toString()}`;
}

export function buildCourseCoverUrl(course = {}) {
  const params = new URLSearchParams();
  if (course.title) params.set("title", String(course.title));
  if (course.department) params.set("domain", String(course.department));
  params.set("mode", course.difficultyLevel || "Self-Paced");
  params.set("duration", "Course");
  return `/api/internship-cover?${params.toString()}`;
}

/**
 * Returns a safe thumbnail URL for an internship.
 * Replaces missing thumbnails or external legacy domain links with our dynamic generator.
 */
export function resolveInternshipThumbnail(internship = {}) {
  const raw = typeof internship?.thumbnail === "string" ? internship.thumbnail.trim() : "";
  if (!raw || /kpinterns\.in/i.test(raw)) {
    return buildInternshipCoverUrl(internship);
  }
  return raw;
}

/**
 * Returns a safe thumbnail URL for a course.
 * Replaces missing thumbnails or external legacy domain links with our dynamic generator.
 */
export function resolveCourseThumbnail(course = {}) {
  const raw = typeof course?.thumbnail === "string" ? course.thumbnail.trim() : "";
  if (!raw || /kpinterns\.in/i.test(raw)) {
    return buildCourseCoverUrl(course);
  }
  return raw;
}

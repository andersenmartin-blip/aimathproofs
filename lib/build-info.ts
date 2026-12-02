export const LATEST_REVIEW_DATE = "November 26, 2026";
export const LATEST_REVIEW_ISO_DATE = "2026-11-26";

export const BUILD_INFO = {
  commit: (process.env.NEXT_PUBLIC_GIT_COMMIT || "local").trim() || "local",
  buildTime: (process.env.NEXT_PUBLIC_BUILD_TIME || "").trim(),
} as const;

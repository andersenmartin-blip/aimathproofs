export const LATEST_REVIEW_DATE = "December 11, 2026";
export const LATEST_REVIEW_ISO_DATE = "2026-12-11";

export const BUILD_INFO = {
  commit: (process.env.NEXT_PUBLIC_GIT_COMMIT || "local").trim() || "local",
  buildTime: (process.env.NEXT_PUBLIC_BUILD_TIME || "").trim(),
} as const;

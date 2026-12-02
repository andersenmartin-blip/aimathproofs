import { BUILD_INFO, LATEST_REVIEW_DATE, LATEST_REVIEW_ISO_DATE } from "../../../lib/build-info";

export const dynamic = "force-dynamic";

export function GET() {
  return Response.json(
    {
      latestReviewDate: LATEST_REVIEW_DATE,
      latestReviewIsoDate: LATEST_REVIEW_ISO_DATE,
      commit: BUILD_INFO.commit,
      buildTime: BUILD_INFO.buildTime || null,
    },
    {
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    },
  );
}

// app/sitemap.ts
// DYNAMIC sitemap. Replaces the static public/sitemap.xml. It lists every
// static page, every blog, AND every active job URL (fetched server-side) so
// Google can discover /careers/[slug] pages — without discovery there is no
// Google Jobs listing.
//
// IMPORTANT: delete public/sitemap.xml after adding this file, otherwise the
// static file shadows this route and your job URLs never get listed.

import type { MetadataRoute } from "next";
import { getJobs } from "@/lib/getJobs";

const BASE = "https://digifocal.in";

// Generate the sitemap fresh at request time so newly added job URLs appear
// without waiting for a rebuild (and so a failed build-time fetch can't cache
// an empty sitemap).
export const dynamic = "force-dynamic";

// lastModified must reflect real content changes: stamping every URL with
// "now" on each request teaches Google to ignore the field. Update the date
// for a route when its content actually changes.
const ROUTES: { path: string; lastModified: string }[] = [
  { path: "/", lastModified: "2026-12-20" },
  { path: "/services", lastModified: "2026-07-04" },
  { path: "/services/software-solutions", lastModified: "2026-12-20" },
  { path: "/services/automation", lastModified: "2026-12-20" },
  { path: "/services/consulting", lastModified: "2026-12-20" },
  { path: "/services/talent", lastModified: "2026-12-20" },
  { path: "/products/recruit-ai", lastModified: "2026-08-27" },
  { path: "/products/clinic-os", lastModified: "2026-08-27" },
  { path: "/industries", lastModified: "2026-07-04" },
  { path: "/industries/finance", lastModified: "2026-12-20" },
  { path: "/industries/healthcare", lastModified: "2026-12-20" },
  { path: "/industries/retail", lastModified: "2026-12-20" },
  { path: "/industries/startups", lastModified: "2026-12-20" },
  { path: "/careers", lastModified: "2026-07-04" },
  { path: "/about", lastModified: "2026-07-04" },
  { path: "/contact", lastModified: "2026-12-20" },
  { path: "/privacy-policy", lastModified: "2026-12-11" },
  { path: "/blogs", lastModified: "2026-12-20" },
  { path: "/blog/companies-hiring-react-developers-pune-2026", lastModified: "2026-05-22" },
  { path: "/blog/it-contract-jobs-mumbai-pay-vs-full-time", lastModified: "2026-05-22" },
  { path: "/blog/servicenow-developer-interview-questions-mumbai", lastModified: "2026-05-22" },
  { path: "/blog/how-to-get-40-percent-hike-switching-it-jobs", lastModified: "2026-05-22" },
  { path: "/blog/it-companies-hiring-freshers-thane-mumbai", lastModified: "2026-05-22" },
  { path: "/blog/it-salary-mumbai-pune-bangalore-2026", lastModified: "2026-05-22" },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // priority/changefreq are omitted: Google ignores both.
  const staticRoutes: MetadataRoute.Sitemap = ROUTES.map((r) => ({
    url: `${BASE}${r.path}`,
    lastModified: new Date(r.lastModified),
  }));

  let jobRoutes: MetadataRoute.Sitemap = [];
  try {
    // getJobs() already drops inactive and expired roles.
    const jobs = await getJobs();
    jobRoutes = jobs.map((job) => ({
      url: `${BASE}/careers/${job.slug}`,
      ...(job.postedDate ? { lastModified: new Date(job.postedDate) } : {}),
    }));
  } catch {
    // If the Sheet is unreachable at build time, still ship the static routes.
  }

  return [...staticRoutes, ...jobRoutes];
}

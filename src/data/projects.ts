// Each project here renders a card on the home page + /projects, and gets its
// own embedded page at /projects/<slug>. To add a project, copy an entry and
// fill it in — `url` is the live site that gets embedded.

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  // The live URL that gets embedded in an <iframe> on the project page.
  url: string;
  // Optional preview/fallback image (used on cards and when an embed is blocked).
  previewImage?: string;
  tags: string[];
  year: string;
  status: "Live" | "In progress" | "Archived";
  featured: boolean;
  highlights?: string[];
  // Set false for sites that block iframe embedding to skip the live preview.
  allowEmbed?: boolean;
};

export const projects: Project[] = [
  {
    slug: "stackon",
    name: "Stackon",
    tagline: "Handover and aftercare for client apps built with Lovable or Bolt.",
    description:
      "Stackon is handover and aftercare software for client apps built with Lovable or Bolt. It records who owns every account behind the app, then runs nightly backups, uptime checks and monthly reports.",
    url: "https://stackon.ai",
    previewImage: "https://stackon.ai/opengraph-image.png",
    tags: ["App handover", "Backups", "Uptime", "Lovable", "Bolt", "Supabase"],
    year: "2026",
    status: "Live",
    featured: true,
    highlights: [
      "A dated record of who owns every account behind the app",
      "Nightly backups, restored every week to prove they work",
      "Uptime alerts and a monthly report for the client",
    ],
    // stackon.ai refuses to load inside other sites' frames.
    allowEmbed: false,
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export const featuredProjects = projects.filter((p) => p.featured);

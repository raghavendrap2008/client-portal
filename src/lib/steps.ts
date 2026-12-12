// The starting checklist for every new project. Owner "client" marks steps only the client can do.
export const WEBSITE_STEPS = ["Plan and content", "Design", "Build", "Your review", "Live on your domain"];

export const BUSINESS_STEPS: [string, "us" | "client"][] = [
  ["Buy the domain name", "client"],
  ["Google Business Profile", "client"],
  ["Google Search Console", "us"],
  ["Review link for happy customers", "us"],
  ["Social media profiles link to the website", "client"],
  ["Ads (optional)", "us"],
];

export type Step = { id: string; kind: "website" | "business"; title: string; status: "todo" | "doing" | "done"; owner: "us" | "client"; sort: number };
export type Project = { id: string; client_name: string; client_email: string; business: string; site_url: string | null; created_at: string };
export type Update = { id: string; body: string; created_at: string };

export const LABEL = { todo: "Not started", doing: "In progress", done: "Done" } as const;

export function percent(steps: Step[]) {
  return steps.length ? Math.round((steps.filter((s) => s.status === "done").length / steps.length) * 100) : 0;
}

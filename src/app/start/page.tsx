import type { Metadata } from "next";
import { Suspense } from "react";
import "../studio.css";
import { Builder } from "@/components/studio/builder";

export const metadata: Metadata = {
  title: "Start your project | Raghavendra",
  description: "Choose your service, design, layout, taste and features, then send the brief on WhatsApp.",
};

async function WithService({ searchParams }: { searchParams: Promise<{ service?: string; business?: string; theme?: string; feature?: string }> }) {
  const { service, business, theme, feature } = await searchParams;
  return <Builder initialService={service} initialBusiness={typeof business === "string" ? business : undefined} initialTheme={typeof theme === "string" ? theme : undefined} initialFeature={typeof feature === "string" ? feature : undefined} />;
}

export default function Start({ searchParams }: PageProps<"/start">) {
  return (
    <Suspense fallback={<div className="studio" />}>
      <WithService searchParams={searchParams as Promise<{ service?: string; business?: string; theme?: string; feature?: string }>} />
    </Suspense>
  );
}

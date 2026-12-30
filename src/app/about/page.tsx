import type { Metadata } from "next";
import { AboutPageClient } from "@/components/AboutPageClient";

export const metadata: Metadata = {
  title: "About MAQAR | مقر — Made for the rooms you actually live in",
  description:
    "How Aboud, Sandy & Tote started designing calm, rent-safe architectural pet furniture and apartment essentials in Abu Dhabi, UAE.",
};

export default function AboutPage() {
  return <AboutPageClient />;
}

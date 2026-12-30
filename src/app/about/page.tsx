import type { Metadata } from "next";
import { AboutPageClient } from "@/components/AboutPageClient";

export const metadata: Metadata = {
  title: "Our Story — FAYY | فَيّ",
  description:
    "Made for the rooms you actually live in. How Aboud, Sandy & Tote started designing quiet, rent-safe pet furniture in Abu Dhabi, UAE.",
};

export default function AboutPage() {
  return <AboutPageClient />;
}

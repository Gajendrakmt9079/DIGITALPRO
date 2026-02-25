import type { Metadata } from "next";
import CasesPageContent from "@/components/cases/CasesPageContent";

export const metadata: Metadata = {
  title: "Cases",
  description:
    "Explore DigitalPro case studies — real results for real brands.",
};

export default function CasesPage() {
  return <CasesPageContent />;
}

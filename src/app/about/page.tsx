import type { Metadata } from "next";
import AboutPageContent from "@/components/about/AboutPageContent";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about DigitalPro — our team, values, and what makes us different.",
};

export default function AboutPage() {
  return <AboutPageContent />;
}

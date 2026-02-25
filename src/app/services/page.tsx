import type { Metadata } from "next";
import ServicesPageContent from "@/components/services/ServicesPageContent";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore DigitalPro's full suite of digital marketing services: brand strategy, social media, SEO, and more.",
};

export default function ServicesPage() {
  return <ServicesPageContent />;
}

import dynamic from "next/dynamic";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import CasesSection from "@/components/CasesSection";
import type { Metadata } from "next";

const CTASectionMini = dynamic(
  () => import("@/components/home/CTASectionMini"),
  { ssr: true },
);

export const metadata: Metadata = {
  title: "DigitalPro — Efficient Marketing Solutions",
  description:
    "Premium digital marketing agency specializing in brand promotion, social media growth, and Google business solutions.",
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesSection preview />
      <CasesSection preview />
      <CTASectionMini />
    </>
  );
}

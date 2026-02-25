import type { Metadata } from "next";
import ContactPageContent from "@/components/contact/ContactPageContent";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project with DigitalPro — reach out and we'll respond within 24 hours.",
};

export default function ContactPage() {
  return <ContactPageContent />;
}

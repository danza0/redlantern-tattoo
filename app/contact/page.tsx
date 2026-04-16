import { Metadata } from "next";
import { ContactPageComponent } from "@/components/pages/contact-page";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Red Lantern Tattoo & Piercing. Request an appointment, consultation, or price quote. Walk-ins welcome.",
};

export default function ContactPage() {
  return <ContactPageComponent />;
}

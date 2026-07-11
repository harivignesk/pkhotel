import { createFileRoute } from "@tanstack/react-router";
import { Contact } from "../components/Contact";
import { PageHeader } from "../components/PageHeader";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact PK Hotel — Sivakasi | Call 89400 33305" },
      { name: "description", content: "Visit or call PK Hotel Sivakasi. Location, phone, WhatsApp, opening hours and directions." },
      { property: "og:title", content: "Contact PK Hotel — Sivakasi" },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: () => (
    <>
      <PageHeader eyebrow="Contact" title="Come, share a meal with us" subtitle="Sivakasi, Tamil Nadu — open daily from 7 AM to 11 PM." />
      <Contact />
    </>
  ),
});

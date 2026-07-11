import { createFileRoute } from "@tanstack/react-router";
import { About } from "../components/About";
import { WhyChoose } from "../components/WhyChoose";
import { PageHeader } from "../components/PageHeader";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About PK Hotel — Trusted Family Restaurant in Sivakasi" },
      { name: "description", content: "Learn the story behind PK Hotel — a family kitchen in Sivakasi serving authentic South Indian and Chinese cuisine for over 25 years." },
      { property: "og:title", content: "About PK Hotel — Trusted Family Restaurant" },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: () => (
    <>
      <PageHeader eyebrow="About Us" title="Our story, plate by plate" subtitle="Twenty-five years of authentic taste, warm hospitality and family memories in Sivakasi." />
      <About />
      <WhyChoose />
    </>
  ),
});

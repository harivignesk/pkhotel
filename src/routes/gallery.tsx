import { createFileRoute } from "@tanstack/react-router";
import { Gallery } from "../components/Gallery";
import { Reviews } from "../components/Reviews";
import { PageHeader } from "../components/PageHeader";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — PK Hotel Sivakasi" },
      { name: "description", content: "A look inside PK Hotel — our interiors, kitchen, signature dishes and happy family moments." },
      { property: "og:title", content: "Gallery — PK Hotel Sivakasi" },
      { property: "og:url", content: "/gallery" },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: () => (
    <>
      <PageHeader eyebrow="Gallery" title="A feast for the eyes" subtitle="Interiors, kitchen action and plates that tell our story." />
      <Gallery />
      <Reviews />
    </>
  ),
});

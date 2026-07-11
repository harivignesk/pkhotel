import { createFileRoute } from "@tanstack/react-router";
import { Reservation } from "../components/Reservation";
import { PageHeader } from "../components/PageHeader";

export const Route = createFileRoute("/reservation")({
  head: () => ({
    meta: [
      { title: "Reserve a Table — PK Hotel Sivakasi" },
      { name: "description", content: "Book your table at PK Hotel Sivakasi. Family dining, celebrations and special occasions welcome." },
      { property: "og:title", content: "Reserve a Table — PK Hotel Sivakasi" },
      { property: "og:url", content: "/reservation" },
    ],
    links: [{ rel: "canonical", href: "/reservation" }],
  }),
  component: () => (
    <>
      <PageHeader eyebrow="Reservation" title="Save your seat" subtitle="Reserve online or call us — we'll take care of the rest." />
      <Reservation />
    </>
  ),
});

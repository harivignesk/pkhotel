import { createFileRoute } from "@tanstack/react-router";
import { PartyHallRegistration } from "../components/PartyHallRegistration";
import { PageHeader } from "../components/PageHeader";

export const Route = createFileRoute("/party-hall")({
  head: () => ({
    meta: [
      { title: "Party Hall Booking & Registration — PK Hotel Sivakasi" },
      { name: "description", content: "Register and book our fully air-conditioned (A/C) Party Hall at PK Hotel Sivakasi for birthdays, receptions, gatherings, and meetings." },
      { property: "og:title", content: "Party Hall Registration — PK Hotel Sivakasi" },
      { property: "og:url", content: "/party-hall" },
    ],
    links: [{ rel: "canonical", href: "/party-hall" }],
  }),
  component: () => (
    <>
      <PageHeader eyebrow="Party Hall" title="Host Your Event" subtitle="Book Sivakasi's premium A/C banquet hall for weddings, birthdays, and conferences." />
      <PartyHallRegistration />
    </>
  ),
});

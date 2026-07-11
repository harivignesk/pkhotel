import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "../components/Hero";
import { About } from "../components/About";
import { MenuCategories } from "../components/MenuCategories";
import { ChefsSpecial } from "../components/ChefsSpecial";
import { WhyChoose } from "../components/WhyChoose";
import { Gallery } from "../components/Gallery";
import { Reviews } from "../components/Reviews";
import { Reservation } from "../components/Reservation";
import { Contact } from "../components/Contact";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "canonical", href: "/" }],
    meta: [{ property: "og:url", content: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <About />
      <MenuCategories />
      <ChefsSpecial />
      <WhyChoose />
      <Gallery />
      <Reviews />
      <Reservation />
      <Contact />
    </>
  );
}

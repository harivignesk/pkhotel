import { createFileRoute } from "@tanstack/react-router";
import { MenuCategories } from "../components/MenuCategories";
import { ChefsSpecial } from "../components/ChefsSpecial";
import { PageHeader } from "../components/PageHeader";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu — South Indian, Biryani, Chinese, Tandoori | PK Hotel" },
      { name: "description", content: "Explore PK Hotel's menu — dosa, idli, biryani, tandoori, Chinese favourites, snacks and refreshing beverages." },
      { property: "og:title", content: "Menu — PK Hotel Sivakasi" },
      { property: "og:url", content: "/menu" },
    ],
    links: [{ rel: "canonical", href: "/menu" }],
  }),
  component: () => (
    <>
      <PageHeader eyebrow="Our Menu" title="Every craving, on one menu" subtitle="From morning tiffins to late-night biryani — vegetarian & non-vegetarian favourites, freshly prepared." />
      <MenuCategories />
      <ChefsSpecial />
    </>
  ),
});

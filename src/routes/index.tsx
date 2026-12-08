import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/HomePage";

const title = "MAA Flowers and Stage SFX | Wedding & Event Decoration, Dhamtari";
const description =
  "Wedding stage, floral and event decoration with lighting and SFX in Dhamtari, Chhattisgarh.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

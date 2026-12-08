import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/HomePage";

const title = "MAA Flowers and Stage SFX | Wedding & Event Decoration, Dhamtari";
const description =
  "Wedding stage, floral and event decoration with lighting and SFX in Dhamtari, Chhattisgarh.";
const heroImage =
  "https://images.pexels.com/photos/33469001/pexels-photo-33469001.jpeg?auto=compress&cs=tinysrgb&h=1080&w=1920";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:image", content: heroImage },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: heroImage },
    ],
  }),
  component: HomePage,
});

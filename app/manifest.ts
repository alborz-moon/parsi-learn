import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ParsiLearn",
    short_name: "ParsiLearn",
    description: "Persian language, culture and knowledge platform",
    start_url: "/",
    display: "standalone",
    background_color: "#F4F5F2",
    theme_color: "#123B50",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}

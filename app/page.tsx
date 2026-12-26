import type { Metadata } from "next";
import { ScrollGlobeHome } from "@/components/home/scroll-globe-home";

export const metadata: Metadata = {
  title: "Blanco Advisory | Nathan White",
  description:
    "Nathan White, founder of Blanco Advisory in Fontana, California. AI visibility assessments, websites, technology and automation for businesses.",
};

export default function HomePage() {
  return <ScrollGlobeHome />;
}

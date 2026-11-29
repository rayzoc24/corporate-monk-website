import { CentralQuestion } from "../components/home/CentralQuestion";
import { DimensionCards } from "../components/home/DimensionCards";
import { Hero } from "../components/home/Hero";
import { WhatIsCoherence } from "../components/home/WhatIsCoherence";
import { RelationshipDiagram } from "../components/diagrams/RelationshipDiagram";
import { homeContent } from "../data/content";
import { usePageMetadata } from "../hooks/usePageMetadata";

export function Home() {
  usePageMetadata(homeContent.pageTitle, homeContent.hero.description);

  return (
    <>
      <Hero />
      <WhatIsCoherence />
      <DimensionCards />
      <RelationshipDiagram />
      <CentralQuestion />
    </>
  );
}

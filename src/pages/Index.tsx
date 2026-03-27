import NavigationDots from "@/components/NavigationDots";
import SectionIntro from "@/components/SectionIntro";
import SectionHistory from "@/components/SectionHistory";
import SectionEvolution from "@/components/SectionEvolution";
import SectionImportance from "@/components/SectionImportance";
import SectionCulturalPreservation from "@/components/SectionCulturalPreservation";
import SectionConclusion from "@/components/SectionConclusion";
import SectionCredits from "@/components/SectionCredits";

const Index = () => (
  <main id="scroll-container" className="h-screen overflow-y-auto" style={{ scrollSnapType: "y mandatory", scrollBehavior: "smooth" }}>
    <NavigationDots />
    <SectionIntro />
    <SectionHistory />
    <SectionEvolution />
    <SectionImportance />
    <SectionCulturalPreservation />
    <SectionConclusion />
    <SectionCredits />
  </main>
);

export default Index;

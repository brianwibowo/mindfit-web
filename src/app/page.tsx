import HeroSlider from "@/components/home/HeroSlider";
import StorySection from "@/components/home/StorySection";
import PricingTable from "@/components/home/PricingTable";
import GroupTraining from "@/components/home/GroupTraining";
import ScheduleSection from "@/components/home/ScheduleSection";
import CTASection from "@/components/common/CTASection";
import PageTransition from "@/components/common/PageTransition";

export default function Home() {
  return (
    <PageTransition>
      <HeroSlider />
      <StorySection />
      <PricingTable />
      <GroupTraining />
      <ScheduleSection />
      <CTASection />
    </PageTransition>
  );
}

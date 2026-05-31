import { HeroSection } from "@/components/sections/HeroSection";
import { StorySection } from "@/components/sections/StorySection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { MenuPreviewSection } from "@/components/sections/MenuPreviewSection";
import { GalleryPreviewSection } from "@/components/sections/GalleryPreviewSection";
import { EmotionalSection } from "@/components/sections/EmotionalSection";
import { ReviewSection } from "@/components/sections/ReviewSection";
import { LocationSection } from "@/components/sections/LocationSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StorySection />
      <ExperienceSection />
      <MenuPreviewSection />
      <GalleryPreviewSection />
      <EmotionalSection />
      <ReviewSection />
      <LocationSection />
    </>
  );
}

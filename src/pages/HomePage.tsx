import { HeroSection } from '../components/sections/HeroSection';
import { ModelViewer } from '../components/three/ModelViewer';
import { VehicleShowcaseSection } from '../components/sections/VehicleShowcaseSection';
import { ScrollStorySection } from '../components/sections/ScrollStorySection';
import { PerformanceSection } from '../components/sections/PerformanceSection';
import { DesignInnovationSection } from '../components/sections/DesignInnovationSection';
import { ExclusiveCtaSection } from '../components/sections/ExclusiveCtaSection';

export function HomePage() {
  return (
    <div>
      <HeroSection />
      <ModelViewer />
      <VehicleShowcaseSection />
      <ScrollStorySection />
      <PerformanceSection />
      <DesignInnovationSection />
      <ExclusiveCtaSection />
    </div>
  );
}

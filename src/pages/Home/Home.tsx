import { HeroSection } from "./HeroSection";
import { Services } from "./Services";
import { Specialties } from "./Specialties";
import { FeaturedDoctors } from "./FeaturedDoctors";
import { RemoteConsultation } from "./RemoteConsultation";
export default function Home() {
  return (
    <>
      <HeroSection />
      <Services />
      <Specialties />
      <FeaturedDoctors />
      <RemoteConsultation />
    </>
  );
}

import { Footer } from "./components/layout/Footer";
import { Navbar } from "./components/layout/Navbar";
import { ComplaintsSection } from "./components/sections/ComplaintsSection";
import { DoctorProfileSection } from "./components/sections/DoctorProfileSection";
import { HeroSection } from "./components/sections/HeroSection";
import { LocationScheduleSection } from "./components/sections/LocationScheduleSection";
import { ServicesSection } from "./components/sections/ServicesSection";

export default function HomePage() {
 return (
  <>
   <Navbar />

   <main>
    <HeroSection />
    <ComplaintsSection />
    <ServicesSection />
    <DoctorProfileSection />
    <LocationScheduleSection />
   </main>

   <Footer />
  </>
 );
}

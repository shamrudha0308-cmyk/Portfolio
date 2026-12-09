import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProjectsSection from "./components/ProjectsSection";
import CapabilitiesAndExperience from "./components/CapabilitiesAndExperience";
import ContactFooter from "./components/ContactFooter";

export default function App() {
  return (
    <div className="min-h-screen bg-[#FBF8F3] text-[#141413]">
      <Navbar />
      <main>
        <Hero />
        <ProjectsSection />
        <CapabilitiesAndExperience />
      </main>
      <ContactFooter />
    </div>
  );
}

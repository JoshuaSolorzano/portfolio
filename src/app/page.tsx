import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import WorkProjects from "@/components/WorkProjects";
import PersonalProjects from "@/components/PersonalProjects";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <WorkProjects />
        <About />
        <Skills />
        <Experience />
        <PersonalProjects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

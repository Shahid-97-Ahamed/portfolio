// The home page: every section, in order.
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Learning from "../components/Learning";
import Education from "../components/Education";
import Experience from "../components/Experience";
import Blog from "../components/Blog";
import VideoResume from "../components/VideoResume";
import Contact from "../components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Learning />
      <Education />
      <Experience />
      <Blog />
      <VideoResume />
      <Contact />
    </>
  );
}

import About from "../components/About";
import Contact from "../components/Contact";
import Cursor from "../components/Cursor";
import Education from "../components/Education";
import Expertise from "../components/Expertise";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import Preloader from "../components/Preloader";
import SelectedWorks from "../components/SelectedWorks";
import Tools from "../components/Tools";
import { useMagnetic, useReveals } from "../hooks/useScrollAnimation";

export default function Page() {
  useReveals();
  useMagnetic();
  return (
    <>
      <Preloader />
      <a className="skip" href="#main">Skip to content</a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Education />
        <Expertise />
        <SelectedWorks />
        <Tools />
        <Contact />
      </main>
      <Footer />
      <Cursor />
    </>
  );
}

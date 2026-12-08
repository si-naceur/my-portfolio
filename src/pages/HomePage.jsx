import { Navbar } from '../components/layout/Navbar.jsx';
import { Footer } from '../components/layout/Footer.jsx';
import { Hero } from '../components/sections/Hero.jsx';
import { About } from '../components/sections/About.jsx';
import { Skills } from '../components/sections/Skills.jsx';
import { Projects } from '../components/sections/Projects.jsx';
import { Experience } from '../components/sections/Experience.jsx';
import { Education } from '../components/sections/Education.jsx';
import { Contact } from '../components/sections/Contact.jsx';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <div className="section-divider" aria-hidden="true" />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

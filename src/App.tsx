import { useRef } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Experience } from './sections/Experience';
import { Projects } from './sections/Projects';
import { Packages } from './sections/Packages';
import { Skills } from './sections/Skills';
import { Education } from './sections/Education';
import { Contact } from './sections/Contact';

import { profile } from './data/profile';
import { navigationItems } from './data/navigation';
import { experience } from './data/experience';
import { projects } from './data/projects';
import { publishedPackages } from './data/packages';
import { skillGroups } from './data/skills';
import { education } from './data/education';

import './styles/global.scss';
import styles from './App.module.scss';

function App() {
  const appRef = useRef<HTMLDivElement>(null);

  const handleScrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerHeight = 70;
      const elementTop = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: elementTop - headerHeight, behavior: 'smooth' });
    }
  };

  return (
    <div ref={appRef} className={styles.app}>
      <a href="#main" className={styles['skip-link']}>
        Skip to main content
      </a>

      <Navbar
        name={profile.name}
        navigationItems={navigationItems}
        resumePath={profile.resumePath}
        onScrollToSection={handleScrollToSection}
      />

      <main id="main" className={styles.main}>
        <Hero profile={profile} onScrollToSection={handleScrollToSection} />
        <About />
        <Experience entries={experience} />
        <Projects projects={projects} />
        <Packages packages={publishedPackages} />
        <Skills skillGroups={skillGroups} />
        <Education entries={education} />
        <Contact profile={profile} />
      </main>

      <Footer
        name={profile.name}
        github={profile.github}
        linkedin={profile.linkedin}
        email={profile.email}
      />
    </div>
  );
}

export default App;

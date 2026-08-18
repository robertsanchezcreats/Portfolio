import { useState } from 'react';
import { motion } from 'framer-motion';
import { useScroll, useSpring } from 'framer-motion';

import {
  Header,
  Work,
  Skills,
  Experience,
  About,
  Contact,
  Footer,
  ProjectModal,
} from './components';

import { projects, experience, skills, certifications } from './data';
import type { Project } from './types';

export default function App() {
  const [active, setActive] = useState<Project | null>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <>
      <motion.div className="progress" style={{ scaleX }} />
      <Header />

      <main id="top">
        <About certifications={certifications} />
        <Work projects={projects} onProjectClick={setActive} />
        <Experience experience={experience} />
        <Skills skills={skills} />
        <Contact />
      </main>

      <Footer />

      <ProjectModal active={active} onClose={() => setActive(null)} />
    </>
  );
}
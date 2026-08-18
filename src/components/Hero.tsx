import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Code2 } from 'lucide-react';
import Scene from './Scene';

export default function Hero() {
  return (
    <section className="hero-modern">
      <div className="hero-content">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .7 }}
          className="eyebrow availability"
        >
          <span /> OPEN TO SENIOR ENGINEERING OPPORTUNITIES
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: .1, duration: .8 }}
        >
          Engineering<br /><span>systems</span><br />that scale.
        </motion.h1>
        <motion.p
          className="hero-description"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .4 }}
        >
          Senior Software Engineer with 10+ years across healthcare, financial services,
          logistics and intelligent cloud workflows.
        </motion.p>
        <motion.div
          className="hero-actions"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .55 }}
        >
          <a href="#work" className="button accent">
            Explore the work <ArrowDown size={16} />
          </a>
          <a href="#contact" className="button ghost">
            Let's connect <ArrowUpRight size={16} />
          </a>
        </motion.div>
        <div className="hero-tech">
          <span>C# / .NET</span><i>+</i><span>React</span><i>+</i><span>Azure</span><i>+</i><span>AI</span>
        </div>
      </div>
      <div className="hero-3d">
        <Scene />
        <div className="floating-card card-one">
          <span>10+</span><small>YEARS<br />ENGINEERING</small>
        </div>
        <div className="floating-card card-two">
          <Code2 size={17} /><small>.NET<br />ARCHITECT</small>
        </div>
        <div className="hero-orbit-label">INTERACTIVE 3D SYSTEM CORE</div>
      </div>
    </section>
  );
}

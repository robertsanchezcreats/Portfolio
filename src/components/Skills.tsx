import { motion } from 'framer-motion';
import { SkillRow } from '../types';
import SectionTitle from './SectionTitle';

interface SkillsProps {
  skills: SkillRow[];
}

export default function Skills({ skills }: SkillsProps) {
  return (
    <section id="skills" className="section">
      <SectionTitle eyebrow="03 / ENGINEERING STACK">
        A stack built for<br /><em>enterprise complexity.</em>
      </SectionTitle>
      <div className="skill-matrix">
        {skills.map(([title, ...items], index) => (
          <motion.div
            className="skill-tile"
            key={title}
            whileHover={{ y: -5, borderColor: "rgba(102,227,196,.45)" }}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * .05 }}
            viewport={{ once: true }}
          >
            <div className="skill-index">0{index + 1}</div>
            <h3>{title}</h3>
            <div>{items.map(x => <span key={x}>{x}</span>)}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

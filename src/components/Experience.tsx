import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { ExperienceItem } from '../types';
import SectionTitle from './SectionTitle';

interface ExperienceProps {
  experience: ExperienceItem[];
}

export default function Experience({ experience }: ExperienceProps) {
  return (
    <section id="experience" className="section experience">
      <SectionTitle eyebrow="04 / EXPERIENCE">
        A decade of<br /><em>production engineering.</em>
      </SectionTitle>
      <div className="experience-list">
        {experience.map((item, i) => (
          <motion.article
            key={item.company}
            className="experience-row"
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: i * .06 }}
            viewport={{ once: true }}
          >
            <div className="exp-period">{item.period}</div>
            <div className="exp-marker"><span /></div>
            <div className="exp-main">
              <h3>{item.role}</h3>
              <p className="company">{item.company} <i>·</i> {item.location}</p>
              <ul>
                {item.bullets.map(b => (
                  <li key={b}>
                    <Check size={14} />{b}
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

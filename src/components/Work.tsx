import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Project } from '../types';
import SectionTitle from './SectionTitle';
import ProjectIcon from './ProjectIcon';

interface WorkProps {
  projects: Project[];
  onProjectClick: (project: Project) => void;
}

export default function Work({ projects, onProjectClick }: WorkProps) {
  return (
    <section id="work" className="section">
      <SectionTitle eyebrow="01 / SELECTED WORK">
        Production experience,<br /><em>presented as systems.</em>
      </SectionTitle>
      <div className="cards">
        {projects.map((project, i) => (
          <motion.article
            key={project.id}
            className={`project-card card-${i + 1}`}
            initial={{ opacity: 0, y: 45 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * .07, duration: .55 }}
            viewport={{ once: true, amount: .15 }}
            onClick={() => onProjectClick(project)}
            whileHover={{ y: -8 }}
          >
            <div className="card-glow" />
            <div className="card-head">
              <span>{project.number}</span><small>{project.label}</small>
            </div>
            <div className="card-icon">
              <ProjectIcon type={project.icon} />
            </div>
            <div className="metric-chip">{project.metric}</div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="tags">
              {project.stack.slice(0, 4).map(t => <span key={t}>{t}</span>)}
            </div>
            <button>OPEN CASE STUDY <ArrowRight size={14} /></button>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

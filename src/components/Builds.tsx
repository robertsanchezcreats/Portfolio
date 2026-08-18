import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Project } from '../types';
import SectionTitle from './SectionTitle';
import ProjectIcon from './ProjectIcon';

interface BuildsProps {
  builds: Project[];
  onProjectClick: (project: Project) => void;
}

function statusLabel(status?: Project['status']) {
  if (status === 'in-progress') return 'IN PROGRESS';
  if (status === 'shipped') return 'SHIPPED';
  return 'PLANNED';
}

export default function Builds({ builds, onProjectClick }: BuildsProps) {
  return (
    <section id="builds" className="section">
      <SectionTitle eyebrow="02 / INDEPENDENT BUILDS">
        Personal projects,<br /><em>built to show range.</em>
      </SectionTitle>
      <p className="builds-intro">
        Outside of client work — built to demonstrate the parts of the stack I don't
        always get to touch professionally, especially AI integration and real-time
        systems.
      </p>
      <div className="cards">
        {builds.map((build, i) => (
          <motion.article
            key={build.id}
            className={`project-card build-card card-${i + 1}`}
            initial={{ opacity: 0, y: 45 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * .07, duration: .55 }}
            viewport={{ once: true, amount: .15 }}
            onClick={() => onProjectClick(build)}
            whileHover={{ y: -8 }}
          >
            <div className="card-glow" />
            <div className="card-head">
              <span>{build.number}</span><small>{build.label}</small>
            </div>
            <div className="card-icon">
              <ProjectIcon type={build.icon} />
            </div>

            <div className="status-row">
              <span className={`status-pill status-${build.status ?? 'planned'}`}>
                {statusLabel(build.status)}
              </span>
              {build.status === 'in-progress' && typeof build.progress === 'number' && (
                <div className="build-progress">
                  <div className="build-progress-fill" style={{ width: `${build.progress}%` }} />
                </div>
              )}
            </div>

            <h3>{build.title}</h3>
            <p>{build.description}</p>
            <div className="tags">
              {build.stack.slice(0, 4).map(t => <span key={t}>{t}</span>)}
            </div>
            <button>VIEW DETAILS <ArrowRight size={14} /></button>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

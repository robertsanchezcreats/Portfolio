import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { Project } from '../types';

interface ProjectModalProps {
  active: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ active, onClose }: ProjectModalProps) {
  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="project-modal"
            initial={{ y: 40, opacity: 0, scale: .97 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 30, opacity: 0 }}
            onClick={(e: React.MouseEvent) => e.stopPropagation()}
          >
            <button className="close-modal" onClick={onClose}>
              <X />
            </button>
            <div className="eyebrow">{active.label}</div>
            <h2>{active.title}</h2>
            <p className="modal-lead">{active.description}</p>
            <h4>TECHNOLOGY</h4>
            <div className="tags">{active.stack.map(x => <span key={x}>{x}</span>)}</div>
            <div className="modal-grid">
              <div>
                <h4>ARCHITECTURE</h4>
                <ul>{active.architecture.map(x => <li key={x}>{x}</li>)}</ul>
              </div>
              <div>
                <h4>ENGINEERING OUTCOMES</h4>
                <ul>{active.outcomes.map(x => <li key={x}>{x}</li>)}</ul>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

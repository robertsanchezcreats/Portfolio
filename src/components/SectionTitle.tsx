import { motion } from 'framer-motion';

interface SectionTitleProps {
  eyebrow: string;
  children: React.ReactNode;
}

export default function SectionTitle({ eyebrow, children }: SectionTitleProps) {
  return (
    <motion.div
      className="section-title"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
    >
      <div className="eyebrow">{eyebrow}</div>
      <h2>{children}</h2>
    </motion.div>
  );
}

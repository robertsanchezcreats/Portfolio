import { BrainCircuit, Database, ShieldCheck, Network, Layers3, Zap, HeartPulse } from 'lucide-react';

interface ProjectIconProps {
  type: string;
}

export default function ProjectIcon({ type }: ProjectIconProps) {
  if (type === 'ai') return <BrainCircuit />;
  if (type === 'finance') return <Database />;
  if (type === 'shield') return <ShieldCheck />;
  if (type === 'logistics') return <Network />;
  if (type === 'realtime') return <Zap />;
  if (type === 'health') return <HeartPulse />;
  return <Layers3 />;
}

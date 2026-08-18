import { ShieldCheck, Network, BrainCircuit } from 'lucide-react';
import SectionTitle from './SectionTitle';
import MiniArchitecture from './MiniArchitecture';

export default function Systems() {
  return (
    <section id="systems" className="section systems">
      <SectionTitle eyebrow="02 / 3D SYSTEMS">
        Architecture you can<br /><em>see, not just read.</em>
      </SectionTitle>
      <div className="systems-grid">
        <div className="system-copy">
          <p className="large-copy">
            A modern engineering portfolio should demonstrate system thinking, not only list technologies.
          </p>
          <p>
            Explore the interactive architecture. Drag the scene to inspect the layers. The visual language represents the recurring architecture patterns described in the professional experience.
          </p>
          <div className="principles">
            <div>
              <ShieldCheck />
              <span>
                <b>Secure by design</b>
                <small>OAuth · OIDC · RBAC · HIPAA · PCI-DSS</small>
              </span>
            </div>
            <div>
              <Network />
              <span>
                <b>Distributed systems</b>
                <small>Microservices · CQRS · Messaging</small>
              </span>
            </div>
            <div>
              <BrainCircuit />
              <span>
                <b>Intelligent workflows</b>
                <small>Azure OpenAI · Snowflake Cortex</small>
              </span>
            </div>
          </div>
        </div>
        <MiniArchitecture />
      </div>
    </section>
  );
}

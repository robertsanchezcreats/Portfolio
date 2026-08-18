interface AboutProps {
  certifications: string[];
}

export default function About({ certifications }: AboutProps) {
  return (
    <section id="about" className="section about">
      <div className="about-card">
        <div>
          <div className="eyebrow">05 / PROFILE</div>
          <h2>Senior engineering.<br /><em>Systems mindset.</em></h2>
        </div>
        <div className="about-text">
          <p>
            Accomplished Senior Software Engineer with over 10 years of experience architecting secure, cloud-native enterprise SaaS, financial services, logistics and healthcare solutions.
          </p>
          <p>
            Experienced in scalable distributed microservices, enterprise APIs, event-driven architecture, cloud deployment pipelines and production-grade AI / LLM workflows.
          </p>
        </div>
      </div>
      <div className="credential-row">
        <div>
          <small>EDUCATION</small>
          <h3>B.S. Computer Science</h3>
          <p>University of Central Florida</p>
        </div>
        <div>
          <small>CERTIFICATIONS</small>
          {certifications.map(x => <p key={x}>✓ {x}</p>)}
        </div>
        <div>
          <small>LANGUAGES</small>
          <p><b>English</b> — Native / Professional</p>
          <p><b>German</b> — Basic Working</p>
          <p><b>Spanish</b> — Conversational</p>
          <p><b>French</b> — Basic Conversational</p>
        </div>
      </div>
    </section>
  );
}

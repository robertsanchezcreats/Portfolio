import { Phone, Github, ArrowUpRight } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="contact-glow" />
      <div className="contact-content">
        <div className="eyebrow">05 / CONTACT</div>
        <h2>Let's build what<br /><em>comes next.</em></h2>
        <p>Senior software engineering · architecture · cloud · AI</p>
        <a className="button accent big" href="tel:+16892902497">
          +1 (689) 290-2497 <ArrowUpRight />
        </a>
        <div className="socials">
          <a href="tel:+16892902497"><Phone /> Phone</a>
          <a href="https://github.com/robertsanchezcreats" target="_blank" rel="noreferrer">
            <Github /> GitHub
          </a>
        </div>
        <p className="contact-location">Hollywood, FL 33020</p>
      </div>
    </section>
  );
}

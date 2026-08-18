import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [menu, setMenu] = useState(false);
  const close = () => setMenu(false);

  return (
    <header className="nav-bar">
      <div className="brand-block" onClick={close}>
        <a href="#top" className="brand-avatar-link" aria-label="Go to top">
          <img src={`${import.meta.env.BASE_URL}profile.jpg`} alt="Robert Sanchez profile" className="brand-avatar" />
        </a>
        <a href="#top" className="logo full-name" aria-label="Go to top">
          Robert's Portfolio
        </a>
      </div>

      <nav className={menu ? 'nav-menu open' : 'nav-menu'}>
        {['about', 'work', 'experience', 'skills', 'contact'].map((x) => (
          <a key={x} href={`#${x}`} onClick={close}>
            {x}
          </a>
        ))}
      </nav>

      <div className="nav-right">
        <div className="name-dev-block" aria-label="Sanchez.dev profile">
          <span className="name-dev-text">Sanchez.dev</span>
        </div>
        <button className="mobile-menu" onClick={() => setMenu(!menu)}>
          {menu ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

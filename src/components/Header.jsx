import { useState } from 'react';

import Logo from './Logo.jsx';
import WebAppLink from './WebAppLink.jsx';

const Header = () => {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="header" onKeyDown={(event) => event.key === 'Escape' && close()}>
      <a href="#top" onClick={close}>
        <Logo />
      </a>
      <button
        type="button"
        className="menu-button"
        aria-expanded={open}
        aria-controls="menu"
        onClick={() => setOpen(!open)}
      >
        {open ? 'Close' : 'Menu'}
      </button>
      <nav id="menu" className={open ? 'is-open' : undefined} aria-label="Sections" onClick={close}>
        <a href="#why">Why</a>
        <a href="#how">How it works</a>
        <a href="#reviews">Reviews</a>
      </nav>
    </header>
  );
};

export default Header;

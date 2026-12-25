import Logo from './Logo.jsx';

const Header = () => (
  <header className="header">
    <a href="#top">
      <Logo />
    </a>
    <nav aria-label="Sections">
      <a href="#why">Why</a>
      <a href="#how">How it works</a>
      <a href="#questions">Questions</a>
    </nav>
  </header>
);

export default Header;

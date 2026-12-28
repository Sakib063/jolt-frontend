import Board from './Board.jsx';
import Download from './Download.jsx';
import WebAppLink from './WebAppLink.jsx';

const Hero = () => (
  <section className="hero" id="top">
    <div className="hero-text">
      <h1>Every job you applied for, sorted</h1>
      <p>
        One was on Facebook, one on LinkedIn, one in a friend&rsquo;s message. Paste each post into
        JOLT and it keeps the details, and where you stand, in one list.
      </p>
      <Download />
      <WebAppLink className="text-link">Start using JOLT here!</WebAppLink>
    </div>
    <Board />
  </section>
);

export default Hero;

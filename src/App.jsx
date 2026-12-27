import Closing from './components/Closing.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import PostBreakdown from './components/PostBreakdown.jsx';
import Questions from './components/Questions.jsx';
import Reviews from './components/Reviews.jsx';
import Why from './components/Why.jsx';

const App = () => (
  <>
    <Header />
    <main>
      <Hero />
      <Why />
      <PostBreakdown />
      <HowItWorks />
      <Reviews />
      <Questions />
      <Closing />
    </main>
  </>
);

export default App;

import '../index.css';
import Navbar     from './components/Navbar';
import Hero       from './components/Hero';
import About      from './components/About';
import Hackathons from './components/Hackathons';
import Team       from './components/Team';
import Join       from './components/Join';
import FAQ        from './components/FAQ';
import Footer     from './components/Footer';

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Hackathons />
      <Team />
      <Join />
      <FAQ />
      <Footer />
    </>
  );
}

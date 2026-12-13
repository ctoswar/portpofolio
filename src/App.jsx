import './styles/globals.css';
import Navbar   from './components/Navbar';
import Hero     from './components/Hero';
import Marquee  from './components/Marquee';
import Work     from './components/Work';
import Services from './components/Services';
import Process  from './components/Process';
import About    from './components/About';
import Contact  from './components/Contact';
import Footer   from './components/Footer';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Work />
        <Services />
        <Process />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

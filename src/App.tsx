import Nav from './components/Nav';
import Hero from './components/Hero';
import Vision from './components/Vision';
import Mission from './components/Mission';
import Transformations from './components/Transformations';
import AppTour from './components/AppTour';
import Progress from './components/Progress';
import Nutrition from './components/Nutrition';
import DataPoints from './components/DataPoints';
import Downloads from './components/Downloads';
import Footer from './components/Footer';
import { useScrollMotion } from './lib/motion';

export default function App() {
  useScrollMotion('home');

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Vision />
        <Mission />
        <Transformations />
        <AppTour />
        <Progress />
        <Nutrition />
        <DataPoints />
        <Downloads />
      </main>
      <Footer />
    </>
  );
}

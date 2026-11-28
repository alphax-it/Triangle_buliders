import { useState, lazy, Suspense } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Stats from './components/Stats/Stats';
import About from './components/About/About';
import Services from './components/Services/Services';
import ScrollProgress from './components/shared/ScrollProgress';
import FloatingWhatsApp from './components/shared/FloatingWhatsApp';

const Packages = lazy(() => import('./components/Packages/Packages'));
const Projects = lazy(() => import('./components/Projects/Projects'));
const Transformation = lazy(() => import('./components/Transformation/Transformation'));
const WhyChooseUs = lazy(() => import('./components/WhyChooseUs/WhyChooseUs'));
const Process = lazy(() => import('./components/Process/Process'));
const LoanSupport = lazy(() => import('./components/LoanSupport/LoanSupport'));
const Faq = lazy(() => import('./components/Faq/Faq'));
const Contact = lazy(() => import('./components/Contact/Contact'));
const Footer = lazy(() => import('./components/Footer/Footer'));

export default function App() {
  const [selectedPackage, setSelectedPackage] = useState(null);

  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <About />
        <Services />
        <Suspense fallback={null}>
          <Packages onSelectPackage={(pkgName) => setSelectedPackage({ name: pkgName, ts: Date.now() })} />
          <Projects />
          <Transformation />
          <WhyChooseUs />
          <Process />
          <LoanSupport />
          <Faq />
          <Contact selectedPackage={selectedPackage} />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
      <FloatingWhatsApp />
    </MotionConfig>
  );
}

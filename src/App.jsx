import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';
import { useState } from 'react';

const App = () => {

  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false)

  return (
    <div className={isMobileNavOpen ? 'hide-scroll' : ''}>
      <Navbar isMobileNavOpen={isMobileNavOpen} setIsMobileNavOpen={setIsMobileNavOpen} />
      <main >
        <Hero />
        <About />
        <CallToAction />
        <Footer />
      </main>
    </div>
  )
}

export default App
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import MemeStory from './components/MemeStory';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Journey from './components/Journey';
import Contact from './components/Contact';
import './App.css';

function App() {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <MemeStory />
        <Education />
        <Skills />
        <Projects />
        <Experience />
        <Journey />
        <Contact />
      </main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <p>Prince Pandit · AI/ML &amp; GenAI Engineer</p>
          <p>Designed for clarity. Built for impact.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;

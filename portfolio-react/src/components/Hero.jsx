import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Code2, Mail } from 'lucide-react';

const Hero = () => {
  return (
    <section id="hero" className="hero-section">
      <div className="container hero-grid">
        <motion.div className="hero-copy"
          initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          <div className="availability"><span /> Available for opportunities</div>
          <p className="hero-kicker">AI/ML · GenAI · Data Science</p>
          <h1>I build useful AI,<br /><em>from idea to impact.</em></h1>
          <p className="hero-lede">
            I'm Prince — an engineer focused on agentic AI, LLM applications, and practical data systems. I turn ambitious ideas into reliable, working software.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">View selected work <ArrowDown size={17} /></a>
            <a className="button button-secondary" href="mailto:iamprince1606@gmail.com"><Mail size={17} /> Get in touch</a>
          </div>
          <div className="hero-proof">
            <a href="https://github.com/PrincePandit16" target="_blank" rel="noreferrer"><Code2 size={16} /> 6+ projects shipped <ArrowUpRight size={14} /></a>
            <span><b>8.14</b> B.E. CGPA</span>
          </div>
        </motion.div>

        <motion.div className="hero-visual"
          initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.65, delay: 0.12 }}>
          <div className="portrait-card">
            <div className="portrait-top">
              <span>PROFILE / 01</span>
              <span className="status-dot">Active</span>
            </div>
            <div className="portrait-body">
              <div className="portrait-monogram" aria-label="Prince Pandit">PP</div>
              <div className="portrait-details">
                <span>Based in India</span>
                <strong>AI Engineer</strong>
                <p>Agentic systems · RAG · NLP · ML</p>
              </div>
            </div>
            <div className="portrait-foot">
              <div><span>FOCUS</span><strong>Intelligent products</strong></div>
              <div><span>STACK</span><strong>Python / LangChain</strong></div>
            </div>
          </div>
          <div className="visual-note note-one"><span>01</span> Build</div>
          <div className="visual-note note-two"><span>02</span> Learn</div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

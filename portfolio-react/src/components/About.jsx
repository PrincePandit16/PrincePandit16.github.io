import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  const stats = [
    { value: '6+', label: 'Projects Built' },
    { value: '3+', label: 'AI Domains' },
    { value: '100%', label: 'Self-Driven' },
    { value: '∞', label: 'Growth Mindset' },
  ];

  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-heading">
          <div><div className="eyebrow">01 · About</div><h2>The person <em>behind the code.</em></h2></div>
          <p>Beginner in title, builder in practice — driven by the belief that every concept should become a real, working outcome.</p>
        </div>
        <div className="about-grid">
          <motion.div initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="about-copy">
            <p>I started with raw curiosity, a laptop, and a deep need to build things that actually work. <strong>Every concept I learn becomes a project.</strong> Every error becomes a lesson.</p>
            <p>My approach is simple: learn it, understand it, then build with it. I work on real problems — from clinic natural-language queries to agentic research workflows.</p>
            <div className="about-quote">“I put in extra effort, learn fast, and focus on smart work to solve real problems.”</div>
          </motion.div>
          <motion.div initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:.1}} className="stats-grid">
            {stats.map((stat) => <div className="stat-card" key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;

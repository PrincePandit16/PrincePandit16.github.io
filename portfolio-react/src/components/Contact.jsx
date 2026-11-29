import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Code2, Globe, Mail } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="section">
      <div className="container">
        <motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="contact-card">
          <div><div className="eyebrow" style={{color:'#bfc1ff'}}>08 · Contact</div><h2>Let's build something <em>meaningful.</em></h2><p>Entry-level in title. Builder in practice. If you need someone who learns fast and ships real things, let's talk.</p></div>
          <div className="contact-actions">
            <a href="mailto:iamprince1606@gmail.com"><span><Mail size={14}/> Email</span><ArrowUpRight size={14}/></a>
            <a href="https://www.linkedin.com/in/prince200" target="_blank" rel="noreferrer"><span><Globe size={14}/> LinkedIn</span><ArrowUpRight size={14}/></a>
            <a href="https://github.com/PrincePandit16" target="_blank" rel="noreferrer"><span><Code2 size={14}/> GitHub</span><ArrowUpRight size={14}/></a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;

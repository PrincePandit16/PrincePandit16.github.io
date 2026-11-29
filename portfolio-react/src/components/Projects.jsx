import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'AI Research & Recommendation Agent',
      tag: 'AI · Agents · LangGraph · Groq',
      impact: 'Live Demo',
      impactColor: 'bg-mint/10 text-mint border-mint/20',
      prob: 'Business analysts spend hours manually researching companies and crafting strategic reports. This autonomous multi-step AI agent runs a LangGraph-style workflow across 5 specialized nodes — generating company insights, business challenges, AI opportunity mapping, and a CEO-ready strategic pitch with a 90-day roadmap.',
      stack: ['LangGraph', 'Groq LLM', 'Streamlit', 'Python', 'State Machine', 'Prompt Eng.'],
      links: [
        { label: 'Live Demo ↗', href: 'https://ai-research-recommendation-agent.streamlit.app/' },
        { label: 'View on GitHub', href: 'https://github.com/PrincePandit16/ai-research-recommendation-agent' },
      ],
      glow: 'bg-primary',
    },
    {
      title: 'AI Competitive Intelligence Agent',
      tag: 'AI · Agents · Automation',
      impact: 'Business impact',
      impactColor: 'bg-white/5 text-text-soft border-white/10',
      prob: 'Analysts spend hours manually tracking competitors and market shifts. This autonomous AI agent researches companies, monitors market trends, and auto-generates strategic reports — delivering actionable intelligence without the manual grind.',
      stack: ['Python', 'AI Agents', 'LLM', 'Automation', 'Report Gen.'],
      links: [
        { label: 'View on GitHub', href: 'https://github.com/PrincePandit16/AI_Competitive_Intelligence_Agent' },
      ],
      glow: 'bg-cyan',
    },
    {
      title: 'Clinic NL2SQL API',
      tag: 'AI · NLP · API',
      impact: 'Healthcare impact',
      impactColor: 'bg-white/5 text-text-soft border-white/10',
      prob: 'Clinic staff can\'t query databases without SQL. This API translates natural language questions into SQL — so non-technical medical staff can retrieve patient data instantly using plain English.',
      stack: ['FastAPI', 'LLM', 'SQL', 'Prompt Eng.', 'Python'],
      links: [
        { label: 'View on GitHub', href: 'https://github.com/PrincePandit16' },
      ],
      glow: 'bg-pink',
    },
    {
      title: 'FastAPI Task Manager',
      tag: 'Backend · CRUD',
      impact: 'Production pattern',
      impactColor: 'bg-white/5 text-text-soft border-white/10',
      prob: 'Full-featured task management REST API with auth, database integration and clean architecture. The backbone pattern for any serious AI application backend.',
      stack: ['FastAPI', 'SQLAlchemy', 'Pydantic', 'SQLite', 'JWT'],
      links: [
        { label: 'View on GitHub', href: 'https://github.com/PrincePandit16' },
      ],
      glow: 'bg-amber',
    },
    {
      title: 'TweetForge',
      tag: 'GenAI · LLM',
      impact: 'Content automation',
      impactColor: 'bg-white/5 text-text-soft border-white/10',
      prob: 'Content creators waste hours crafting posts. TweetForge uses LLMs to generate tweet threads, viral hooks, and content calendars from a single topic input in seconds.',
      stack: ['LangChain', 'OpenAI API', 'FastAPI', 'Prompt Eng.'],
      links: [
        { label: 'View on GitHub', href: 'https://github.com/PrincePandit16' },
      ],
      glow: 'bg-primary',
    },
    {
      title: 'AI Email Classifier',
      tag: 'ML · NLP',
      impact: 'Business automation',
      impactColor: 'bg-white/5 text-text-soft border-white/10',
      prob: 'Businesses receive thousands of emails daily. This classifier auto-categorises emails into support, sales, spam, or urgent — cutting manual triage time and freeing teams to focus on what matters.',
      stack: ['NLP', 'scikit-learn', 'TF-IDF', 'Python', 'Pandas'],
      links: [
        { label: 'View on GitHub', href: 'https://github.com/PrincePandit16/AI_Email_Classifier' },
      ],
      glow: 'bg-cyan',
    },
    {
      title: 'ANN Customer Churn Predictor',
      tag: 'Deep Learning · ANN',
      impact: 'Business Intelligence',
      impactColor: 'bg-white/5 text-text-soft border-white/10',
      prob: 'Banks lose millions to customer churn every year. This end-to-end ANN model predicts which customers are likely to leave, giving businesses time to act. Deployed as a live Streamlit web app.',
      stack: ['TensorFlow', 'Keras', 'Streamlit', 'Pandas', 'scikit-learn'],
      links: [
        { label: 'View on GitHub', href: 'https://github.com/PrincePandit16/ANN-Customer-Churn-Prediction' },
      ],
      glow: 'bg-pink',
    },
    {
      title: 'SEC-RAG',
      tag: 'AI · Security · RAG · LLMs',
      impact: 'Security impact',
      impactColor: 'bg-white/5 text-text-soft border-white/10',
      prob: 'Analyzing security documents is tedious and prone to oversight. SEC-RAG implements a specialized Retrieval-Augmented Generation pipeline to allow security professionals to query complex security policies and standards with high precision and cited sources.',
      stack: ['RAG', 'LangChain', 'Vector DB', 'Python', 'Security Analysis'],
      links: [
        { label: 'View on GitHub', href: 'https://github.com/PrincePandit16/sec-rag' },
      ],
      glow: 'bg-cyan',
    },
    {
      title: 'MyAI-Core',
      tag: 'AI · Framework · Core Engine',
      impact: 'Under Development',
      impactColor: 'bg-primary/10 text-primary-2 border-primary/30',
      prob: 'Currently architecting a centralized AI core designed to unify multiple LLM capabilities into a single, extensible framework. Focusing on modularity, prompt optimization, and efficient state management for complex AI agent interactions.',
      stack: ['Python', 'Agentic AI', 'Modular Architecture', 'LLM Orchestration'],
      links: [
        { label: 'View on GitHub', href: 'https://github.com/PrincePandit16/MyAI-Core' },
      ],
      glow: 'bg-primary',
    },
  ];

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-heading">
          <div><div className="eyebrow">05 · Selected work</div><h2>Real problems. <em>Real solutions.</em></h2></div>
          <p>Projects built around measurable outcomes — not tutorial replicas or disconnected experiments.</p>
        </div>
        <div className="project-toolbar"><span className="project-count">CASE INDEX / {String(projects.length).padStart(2,'0')}</span></div>
        <div className="project-grid">
          {projects.map((proj, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="project-card"
            >
              <div className="project-meta"><span>{proj.tag}</span><span className="project-status">{proj.impact}</span></div>
              <h3>{proj.title}</h3>
              <p>{proj.prob}</p>
              <div className="tag-row">{proj.stack.map((s) => <span className="tag" key={s}>{s}</span>)}</div>
              <div className="project-links">{proj.links.map((link) => <a key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.label} <ArrowUpRight size={13}/></a>)}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

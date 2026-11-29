import React from 'react';
import { motion } from 'framer-motion';

const Journey = () => {
  const steps = [
    { phase: 'Foundation', title: 'Python & Data Science Fundamentals', desc: 'Core Python, Pandas, NumPy, statistics, and EDA. Structured courses + immediate application to mini-projects.', tags: ['Python', 'Pandas', 'Statistics', 'EDA'] },
    { phase: 'ML Phase', title: 'Classical Machine Learning', desc: 'Supervised and unsupervised learning — regression, classification, clustering, SVMs. Built the AI Email Classifier.', tags: ['scikit-learn', 'Feature Eng.', 'Model Eval', 'Kaggle'] },
    { phase: 'Deep Learning', title: 'Neural Networks & ANN', desc: 'ANN architectures, backpropagation, and deployment. Applied to the ANN Customer Churn Predictor.', tags: ['TensorFlow', 'Keras', 'ANN', 'Streamlit'] },
    { phase: 'NLP + Voice', title: 'Natural Language Processing & Voice AI', desc: 'Built the Talking Healthcare Chatbot — a complete NLP pipeline with intent classification and voice I/O.', tags: ['NLTK', 'Intent Classification', 'SpeechRecognition', 'Voice AI'] },
    { phase: 'Backend + APIs', title: 'FastAPI & Production Code Patterns', desc: 'Realised AI models are useless without APIs. Learned FastAPI, REST design, database integration, and auth.', tags: ['FastAPI', 'SQLAlchemy', 'Pydantic', 'REST'] },
    { phase: 'GenAI Era', title: 'LLMs, LangChain & Generative AI', desc: 'Deep in LangChain, RAG pipelines, and LLM integration. Built TweetForge and the Clinic NL2SQL API.', tags: ['LangChain', 'RAG', 'HuggingFace', 'Prompt Eng.'] },
    { phase: 'Now → Agentic AI', title: 'Agentic AI Engineer Intern @ ArisGlobal', desc: 'Exploring enterprise LangGraph workflows, production RAG architectures, and AWS-powered GenAI systems.', tags: ['LangGraph', 'AWS', 'Enterprise AI', 'Agentic Systems'], current: true },
  ];

  return (
    <section id="journey" className="section">
      <div className="container">
        <div className="section-heading">
          <div><div className="eyebrow">07 · Learning journey</div><h2>How I got here — <em>honestly.</em></h2></div>
          <p>Self-directed, increasingly specialized, and always grounded in one rule: learn by building.</p>
        </div>
        <div className="journey-grid">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`journey-step ${step.current ? 'current' : ''}`}
            >
              <span>{String(i + 1).padStart(2,'0')} · {step.phase}</span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Journey;

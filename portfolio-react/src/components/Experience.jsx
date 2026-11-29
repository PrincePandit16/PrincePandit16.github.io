import React from 'react';
import { motion } from 'framer-motion';

const Experience = () => {
  const experiences = [
    {
      role: 'Agentic AI Engineer Intern',
      company: 'ArisGlobal',
      date: 'Jun. 2026 – Present',
      location: '📍 Bengaluru, Karnataka',
      current: true,
      bullets: [
        'Onboarding into enterprise Agentic AI development, collaborating with cross-functional engineering teams to understand ongoing LLM and LangGraph-based project architectures.',
        'Exploring production RAG pipelines, agentic workflows, and AWS cloud integrations to build foundational knowledge of the team\'s GenAI ecosystem.',
        'Actively researching LangChain tooling, prompt engineering strategies, and multi-agent design patterns to contribute to upcoming development sprints.',
      ],
      tags: ['LangGraph', 'LangChain', 'LLMs', 'AWS', 'RAG', 'Prompt Engineering', 'GenAI'],
    },
    {
      role: 'Artificial Intelligence Intern',
      company: 'Infosys Springboard',
      date: 'Dec. 2025 – Mar. 2026',
      location: '📍 Umbergaon, Gujarat',
      current: false,
      bullets: [
        'Engineered a Zero-Shot NLP classification model for enterprise email intent detection across 5+ classes, achieving 85%+ F1-score on real-world data.',
        'Built a custom preprocessing pipeline (tokenization, lemmatization, stop-word removal) reducing input noise by 40% and improving model convergence.',
        'Integrated the model into an agile AI workflow, cutting manual email triage time by 60% across high-volume communication pipelines.',
      ],
      tags: ['Zero-Shot NLP', 'Python', 'scikit-learn', 'NLTK', 'Streamlit', 'Email Classification'],
    },
    {
      role: 'Artificial Intelligence Intern',
      company: 'Enjay IT Solutions Ltd',
      date: 'Apr. 2025 – Oct. 2025',
      location: '📍 Bhilad, Gujarat',
      current: false,
      bullets: [
        'Deployed end-to-end ML pipelines using scikit-learn for regression and clustering tasks, achieving 90% model accuracy on production business datasets.',
        'Applied feature engineering and hyperparameter tuning to optimize supervised learning models across multiple production use cases, improving generalization and reliability.',
        'Leveraged Pandas and NumPy for large-scale data wrangling, boosting pipeline processing speed by 30% on legacy datasets.',
      ],
      tags: ['scikit-learn', 'Pandas', 'NumPy', 'ML Pipelines', 'Feature Engineering', 'Python'],
    },
  ];

  return (
    <section id="experience" className="section section-alt">
      <div className="container">
        <div className="section-heading">
          <div><div className="eyebrow">06 · Experience</div><h2>Where I've <em>been building.</em></h2></div>
          <p>Enterprise environments and focused internships — applying AI engineering to real workflows and measurable outcomes.</p>
        </div>
        <div className="experience-list">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              className="experience-card"
            >
              <div className="experience-date">{exp.current && <span className="current">● CURRENT</span>}<br/>{exp.date}<br/>{exp.location}</div>
              <div>
                <h3>{exp.role}</h3><div className="experience-company">{exp.company}</div>
                <ul>{exp.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
                <div className="tag-row">{exp.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;

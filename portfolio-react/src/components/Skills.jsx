import React from 'react';
import { motion } from 'framer-motion';
import { Bot, BrainCircuit, Database } from 'lucide-react';

const Skills = () => {
  const skillSets = [
    {
      title: 'AI / Machine Learning',
      icon: '🤖',
      color: 'bg-primary/10 text-primary-2 border-primary/20',
      skills: ['Python', 'scikit-learn', 'TensorFlow', 'Keras', 'PyTorch(basics)', 'NLP', 'ANN'],
    },
    {
      title: 'Generative AI',
      icon: '✨',
      color: 'bg-cyan/10 text-cyan border-cyan/20',
      skills: ['LangChain', 'HuggingFace', 'RAG', 'Prompt Engineering', 'LLMs', 'Vector DBs', 'Embeddings', 'LangGraph'],
    },
    {
      title: 'Data Science',
      icon: '📊',
      color: 'bg-pink/10 text-pink border-pink/20',
      skills: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'SQL', 'EDA', 'Feature Eng.', 'Streamlit', 'PostgreSQL'],
    },
    {
      title: 'Backend & APIs',
      icon: '⚡',
      color: 'bg-mint/10 text-mint border-mint/20',
      skills: ['FastAPI', 'REST APIs', 'Pydantic', 'SQLAlchemy'],
    },
    {
      title: 'Tools & Workflow',
      icon: '🛠️',
      color: 'bg-amber/10 text-amber border-amber/20',
      skills: ['AWS', 'Git / GitHub', 'Jupyter', 'VS Code', 'Google Colab', 'n8n', 'Linux', 'Docker'],
    },
    {
      title: 'AI Ecosystem',
      icon: '🌐',
      color: 'bg-primary/10 text-primary-2 border-primary/20',
      skills: ['Claude Code', 'Groq','gemini'],
    },
  ];

  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <div className="section-heading">
          <div><div className="eyebrow">04 · Technical skills</div><h2>Tools I use to <em>ship.</em></h2></div>
          <p>A practical toolkit spanning machine learning, generative AI, data engineering, APIs, and deployment.</p>
        </div>
        <div className="skills-grid">
          {skillSets.map((set, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="skill-card"
            >
              <div className="skill-card-head"><div className="skill-icon">{i % 3 === 0 ? <Bot size={18}/> : i % 3 === 1 ? <BrainCircuit size={18}/> : <Database size={18}/>}</div><h3>{set.title}</h3></div>
              <div className="tag-row">{set.skills.map((skill) => <span className="tag" key={skill}>{skill}</span>)}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

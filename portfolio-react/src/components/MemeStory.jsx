import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const MemeStory = () => {
  const memes = [
    {
      num: '1',
      title: 'Student vs Recruiter Energy',
      vibe: 'The wake-up call',
      vs: {
        left: { em: '😤', who: 'What I thought mattered', say: '"I watched 100+ tutorials, finished 10 courses, and got certified."', status: 'bad' },
        right: { em: '🤨', who: 'What the recruiter said', say: '"That\'s cool. But... show me what you actually built."', status: 'good' },
      },
      tagline: 'Tutorials end. Projects speak forever.',
      reveal: [
        { label: 'Mindset', text: 'I hit this wall early and it redirected everything. I realised that knowledge without output is just expensive entertainment. That realisation is why every project in my portfolio exists.' },
        { label: 'Approach', text: 'I now treat every new concept as incomplete until I\'ve shipped something with it. NL2SQL API, Email Classifier, TweetForge — each one was me proving a concept isn\'t just theory.' },
        { label: 'For you', text: 'I don\'t just bring knowledge to a team. I bring working outputs. Day one, I\'m already thinking about what I can build.' },
      ],
    },
    {
      num: '2',
      title: 'The GenAI Overwhelm Is Real',
      vibe: 'The chaos phase',
      chaos: [
        'LLMs', 'LangChain', 'NLP', 'RAG Pipelines', 'Transformers', 'Vector DBs', 'Fine-tuning', 'HuggingFace', 'Agents', 'Prompt Engineering', 'Embeddings', 'FastAPI', 'FAISS', 'OpenAI API', 'Chroma DB'
      ],
      resolve: 'Me: "Okay. Deep breath. One concept at a time. Let\'s build."',
      tagline: 'Overwhelm is a phase. Determination is a trait.',
      reveal: [
        { label: 'Mindset', text: 'GenAI is enormous and messy. I didn\'t pretend otherwise. I looked at the chaos, acknowledged it, and built a system to tackle it anyway. That\'s not naive optimism — that\'s execution.' },
        { label: 'Strategy', text: 'I break massive domains into digestible chunks. Learn one concept → go deep → build something → move on.' },
        { label: 'Soft skill', text: 'I\'m comfortable with ambiguity. In real AI work, the problem space is always messy. I\'ve trained myself to stay structured inside the chaos.' },
      ],
    },
    {
      num: '3',
      title: 'The Builder Mindset Unlocked',
      vibe: 'The transformation',
      flow: [
        { phase: 'Phase 1', em: '🤯', text: '"I have absolutely no idea what I\'m doing or why this error exists."', dim: true },
        { phase: 'Phase 2', em: '🚀', text: '"I just shipped a real AI application. Users can actually use this."', dim: false },
      ],
      note: 'Every single project started as Phase 1. Every single one shipped as Phase 2.',
      tagline: 'From confusion to creation. That\'s the whole game.',
      reveal: [
        { label: 'Pattern', text: 'I\'ve been in Phase 1 many times. Staring at blank files, broken APIs, and error stacks. I stayed in the problem until I figured it out. That\'s not talent — that\'s discipline.' },
        { label: 'Track record', text: 'Talking Healthcare Bot, Clinic NL2SQL, TweetForge — all started as Phase 1 and shipped as Phase 2. This is a repeatable pattern.' },
        { label: 'For you', text: 'I don\'t give up when things get hard. Not as a motivational line — as a proven track record you can verify on my GitHub.' },
      ],
    },
  ];

  return (
    <section id="story" className="section section-alt">
      <div className="container">
        <div className="section-heading">
          <div><div className="eyebrow">02 · Field notes</div><h2>Three truths from <em>the journey.</em></h2></div>
          <p>Honest snapshots of how I moved from consuming knowledge to consistently shipping outcomes.</p>
        </div>
        <div className="story-list">
          {memes.map((meme, i) => (
            <MemeCard key={i} meme={meme} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

const MemeCard = ({ meme, index }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`story-card ${isOpen ? 'open' : ''}`}
    >
      <button type="button" className="story-header" onClick={() => setIsOpen(!isOpen)} aria-expanded={isOpen}>
        <span className="story-number">{meme.num}</span><strong>{meme.title}</strong><span>{meme.vibe}</span><ChevronDown size={18}/>
      </button>

      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          className="px-8 pb-8 pt-0"
        >
          <div className="story-content">
            {meme.reveal.map((item, idx) => (
              <div key={idx} className="story-insight">
                <span>{item.label}</span>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default MemeStory;

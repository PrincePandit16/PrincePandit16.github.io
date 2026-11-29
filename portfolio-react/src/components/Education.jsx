import React from 'react';
import { motion } from 'framer-motion';

const Education = () => {
  const edu = [
    {
      badge: '🎓 Bachelor\'s Degree',
      badgeColor: 'bg-primary/10 text-primary-2 border-primary/30',
      name: 'B.E. in Artificial Intelligence and Data Science',
      inst: 'SITRC',
      year: '2021 – 2025',
      grade: 'CGPA: 8.14 / 10',
      desc: 'Strong foundation in Artificial Intelligence & Data Science with hands-on experience in Machine Learning, Deep Learning, Data Analytics, DBMS, and Software Development along with practical exposure to Generative AI and real-world AI projects.',
      tags: ['Machine Learning', 'Deep Learning', 'Generative AI', 'Python', 'Data Analytics'],
      main: true,
    },
    {
      badge: '🏫 Higher Secondary',
      badgeColor: 'bg-cyan/10 text-cyan border-cyan/30',
      name: 'Science Stream · PCM + CS',
      inst: 'P.G. Junior College',
      year: '2019 – 2021',
      grade: '79.18%',
      desc: 'First exposure to programming logic, analytical thinking, and problem solving.',
      tags: ['Physics', 'Chemistry', 'Maths', 'Computer Science'],
      main: false,
    },
    {
      badge: '🏫 Secondary School',
      badgeColor: 'bg-cyan/10 text-cyan border-cyan/30',
      name: 'SSC Board Education',
      inst: 'M. M. High School',
      year: '2018 – 2019',
      grade: '70.17%',
      desc: 'Built the academic foundation in mathematics, science, and logical reasoning that later sparked my interest in technology and problem solving.',
      tags: ['Mathematics', 'Science', 'Logical Thinking', 'Problem Solving'],
      main: false,
    },
  ];

  return (
    <section id="education" className="section">
      <div className="container">
        <div className="section-heading">
          <div><div className="eyebrow">03 · Education</div><h2>Where it all <em>began.</em></h2></div>
          <p>An academic foundation in AI and data science that developed into a hands-on engineering practice.</p>
        </div>
        <div className="education-grid">
          {edu.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`education-card ${item.main ? 'primary' : ''}`}
            >
              <span className="edu-type">{item.badge}</span>
              <h3>{item.name}</h3>
              <p>{item.inst}</p>
              <p>{item.desc}</p>
              <div className="edu-year"><span>{item.year}</span><strong>{item.grade}</strong></div>
              <div className="tag-row">{item.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;

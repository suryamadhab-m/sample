import React from 'react';

const HowItWorks = () => (
  <section style={styles.section}>
    <h2>How SkillBridge Works</h2>
    <div style={styles.columns}>
      {data.map((item, index) => (
        <div key={index} style={styles.column}>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </div>
      ))}
    </div>
  </section>
);

const data = [
  {
    title: 'For Volunteers',
    description: 'Create your profile, browse opportunities, and apply to projects that match your skills and interests.',
  },
  {
    title: 'For NGOs',
    description: 'Post your projects, find skilled volunteers, and manage your engagements with ease.',
  },
  {
    title: 'Make Impact',
    description: 'Complete projects that make a real difference and gain valuable experience.',
  },
];

const styles = {
  section: {
    padding: '60px 20px',
    backgroundColor: '#f1f1f1',
    textAlign: 'center',
  },
  columns: {
    display: 'flex',
    justifyContent: 'center',
    gap: '40px',
    flexWrap: 'wrap',
    marginTop: '40px',
  },
  column: {
    maxWidth: '300px',
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
  },
};

export default HowItWorks;
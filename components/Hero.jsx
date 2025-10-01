import React from 'react';

const Hero = () => (
  <section style={styles.hero}>
    <h1>Connecting Skilled Volunteers with Meaningful Opportunities</h1>
    <p>
      SkillBridge is the premier platform that matches talented volunteers with NGOs and nonprofits that need their help.
      Enhance your resume while developing your skills and expanding your network.
    </p>
    <div style={styles.buttons}>
      <button style={styles.volunteer}>Login as Volunteer</button>
      <button style={styles.ngo}>Login as NGO</button>
    </div>
  </section>
);

const styles = {
  hero: {
    textAlign: 'center',
    padding: '60px 20px',
  },
  buttons: {
    display: 'flex',
    justifyContent: 'center',
    gap: '20px',
    marginTop: '30px',
  },
  volunteer: {
    backgroundColor: '#0077cc',
    color: 'white',
    padding: '12px 24px',
    border: 'none',
    borderRadius: '4px',
    fontSize: '16px',
    cursor: 'pointer',
  },
  ngo: {
    backgroundColor: '#28a745',
    color: 'white',
    padding: '12px 24px',
    border: 'none',
    borderRadius: '4px',
    fontSize: '16px',
    cursor: 'pointer',
  },
};

export default Hero;
import React from 'react';

const CTA = () => (
  <section style={styles.cta} id="get-started">
    <h2>Ready to Get Started?</h2>
    <p>Join thousands of volunteers and NGOs already making a difference through SkillBridge.</p>
    <div style={styles.buttons}>
      <button style={styles.volunteer}>Sign Up as Volunteer</button>
      <button style={styles.ngo}>Sign Up as NGO</button>
    </div>
  </section>
);

const styles = {
  cta: {
    padding: '60px 20px',
    textAlign: 'center',
  },
  buttons: {
    display: 'flex',
    justifyContent: 'center',
    gap: '20px',
    flexWrap: 'wrap',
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

export default CTA;
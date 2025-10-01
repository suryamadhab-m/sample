import React from 'react';

const Header = () => {
  const scrollToCTA = () => {
    const target = document.getElementById('get-started');
    if (!target) return;

    const topOffset = target.getBoundingClientRect().top + window.pageYOffset;
    const duration = 600; // scroll duration in ms
    const start = window.pageYOffset;
    const distance = topOffset - start;
    let startTime = null;

    const easeInOutQuad = (t) =>
      t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;

    const animateScroll = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const timeElapsed = currentTime - startTime;
      const progress = Math.min(timeElapsed / duration, 1);
      const ease = easeInOutQuad(progress);

      window.scrollTo(0, start + distance * ease);

      if (timeElapsed < duration) {
        requestAnimationFrame(animateScroll);
      }
    };

    requestAnimationFrame(animateScroll);
  };

  return (
    <header style={styles.header}>
      <div style={styles.logo}>SkillBridge</div>
      <button style={styles.navButton} onClick={scrollToCTA}>Sign Up</button>
    </header>
  );
};

const styles = {
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px 40px',
    backgroundColor: '#f8f9fa',
    borderBottom: '1px solid #ddd',
  },
  logo: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#0077cc',
  },
  navButton: {
    backgroundColor: '#0077cc',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    fontSize: '16px',
    borderRadius: '4px',
    cursor: 'pointer',
  },
};

export default Header;
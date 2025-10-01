import React from 'react';

const Footer = () => (
  <footer style={styles.footer}>
    <a href="#">Contact the Help Desk</a> | <a href="#">Terms of Use</a><br />
    © 2023 SkillBridge. Connecting skills with purpose.
  </footer>
);

const styles = {
  footer: {
    backgroundColor: '#f8f9fa',
    padding: '20px 40px',
    textAlign: 'center',
    fontSize: '14px',
    borderTop: '1px solid #ddd',
  },
};

export default Footer;
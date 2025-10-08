import React from 'react';
import { motion } from 'framer-motion';
import '../styles/footer.css';

export function Footer() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.8 }}
      viewport={{ once: true }}
      className="footer"
    >
      <p className="footer-main">
        &copy; 2025 HORROR×GAMES DEVELOPER. All rights reserved.
      </p>
      <p className="footer-sub">
        Built with React, TypeScript, and a touch of digital darkness.
      </p>
    </motion.div>
  );
}

export default Footer;
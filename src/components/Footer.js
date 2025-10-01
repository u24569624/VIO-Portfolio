import React from 'react';
import { motion } from 'framer-motion';

function Footer() {
  return (
    <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        viewport={{ once: true }}
    >
        <p>
        &copy; 2025 Chloe Kruger. All rights reserved.
        </p>
        <p>
        Built with React, JavaScript, and a touch of digital darkness.
        </p>
    </motion.div>
  );
}

export default Footer;
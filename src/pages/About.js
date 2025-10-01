import React from 'react';
import { motion } from 'framer-motion';
import Card from '../components/StatCards';

function About() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
    >
    <section id="about" class="about">
        <h2 class="section-title">About Me</h2>
        <div class="about-content">
            <div class="about-text">
                <p>I'm a creative developer who thrives at the intersection of art and technology. My work spans illustration, animation, and interactive design, with a focus on creating experiences that captivate and engage.</p>
                <p>Whether I'm coding a web application, animating characters, or designing user interfaces, I approach every project as an opportunity to push creative boundaries and tell compelling stories through digital media.</p>
            </div>
        </div>
    </section>

    <Card/>
    </motion.div>

    
  );
}

export default About;
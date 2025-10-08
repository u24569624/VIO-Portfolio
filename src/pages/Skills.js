import React from 'react';
import { motion } from 'motion/react';
import {Zap, Brain } from 'lucide-react';
import Skill from '../components/Skill';
import Abilities from '../components/Abilities';
import Footer from '../components/Footer';
import '../styles/Skills.css';

function Skills() {
  return (
    <section id="skills">
      <div>
        <div></div>
      </div>

      <div>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2>
            <span></span>SKILLS<span></span>
          </h2>
          <p>
            &gt; Character stats and abilities...
          </p>
          <div>
            <Zap/>
            <span>LEVEL: 25</span>
            <span>|</span>
            <Brain/>
            <span>EXP: 99,999 / 100,000</span>
          </div>
          <div></div>
          <Skill/>
        </motion.div>
        <Abilities/>
        </div>
        <Footer/>
    </section>
  );
}

export default Skills;
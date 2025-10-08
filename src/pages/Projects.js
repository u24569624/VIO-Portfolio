import React from 'react';
import { motion } from 'framer-motion';
import Project from '../components/Project';
import Footer from '../components/Footer';
import '../styles/Projects.css';

function Projects() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
    >
      <Project/>
      <Footer/>
    </motion.div>
  );
}

export default Projects;
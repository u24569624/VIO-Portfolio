import React from 'react';
import { motion } from 'framer-motion';
import Form from '../components/Form';
import Socials from '../components/Socials';
import Term from '../components/Terminal';
import '../styles/Contact.css';

function Contact() {
  return (
    <section id="contact">

      <div>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2>
            <span>~$</span> CONTACT<span>.exe</span>
          </h2>
          <p>
            &gt; Ready to collaborate on your next nightmare?
          </p>
          <div></div>
        </motion.div>
        </div>
        <Form/>
        <Socials/>
        <Term/>
        </section>
  );
}

export default Contact;
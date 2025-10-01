import React from 'react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { Mail, Github} from 'lucide-react';

function Socials() {
      const socialLinks = [
    {
      name: 'GitHub',
      icon: Github,
      href: '#',
      color: 'hover:text-gray-300',
      description: 'View my code repositories'
    },
    {
      name: 'Email',
      icon: Mail,
      href: 'mailto:developer@example.com',
      color: 'hover:text-red-400',
      description: 'Direct communication'
    }
  ];
  return (
    <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        viewport={{ once: true }}
    >
    <div>
        <h3>
        <span>&gt;</span> CONNECT_SOCIALS
        </h3>
        
        <div>
        {socialLinks.map((link, index) => (
            <motion.a
            key={link.name}
            href={link.href}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            >
            <link.icon />
            <div>
                <div >{link.name}</div>
                <div>{link.description}</div>
            </div>
            </motion.a>
        ))}
        </div>
    </div>
    </motion.div>
  );
}

export default Socials;
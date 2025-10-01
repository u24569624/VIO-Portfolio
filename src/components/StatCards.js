import React from 'react';
import { motion } from 'motion/react';
import { Ghost, Heart, Skull } from 'lucide-react';

function Card() {
      const stats = [
    { label: 'YEARS_CODING', value: '3+', icon: Skull },
    { label: 'PROJECTS_HAUNTED', value: '50+', icon: Ghost },
    { label: 'CAFFEINE_LEVEL', value: '99%', icon: Heart },
  ];
  return (
            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <stat.icon/>
                  <div>{stat.value}</div>
                  <div>{stat.label}</div>
                </motion.div>
              ))}
            </div>
  );
}

export default Card;
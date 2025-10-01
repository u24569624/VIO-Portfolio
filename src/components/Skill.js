import React from 'react';
import { motion } from 'motion/react';
import { Code, Palette, Database, Gamepad2} from 'lucide-react';

function Skill() {
    const skillCategories = [
    {
      icon: Code,
      title: 'FRONTEND_MAGIC',
      color: 'from-blue-500 to-cyan-500',
      skills: [
        { name: 'React/Next.js', level: 90, description: 'Component wizardry' },
        { name: 'TypeScript', level: 85, description: 'Type-safe spells' },
        { name: 'Tailwind CSS', level: 95, description: 'Styling sorcery' },
        { name: 'Motion/Framer', level: 80, description: 'Animation enchantments' }
      ]
    },
    {
      icon: Database,
      title: 'BACKEND_DEMONS',
      color: 'from-green-500 to-emerald-500',
      skills: [
        { name: 'Node.js', level: 75, description: 'Server-side spirits' },
        { name: 'Python', level: 70, description: 'Serpentine scripts' },
        { name: 'PostgreSQL', level: 80, description: 'Database necromancy' },
        { name: 'API Design', level: 85, description: 'Interface incantations' }
      ]
    },
    {
      icon: Palette,
      title: 'DESIGN_DARKNESS',
      color: 'from-purple-500 to-pink-500',
      skills: [
        { name: 'UI/UX Design', level: 85, description: 'User experience haunting' },
        { name: 'Figma', level: 90, description: 'Design dimension travel' },
        { name: 'Adobe Creative', level: 75, description: 'Creative conjuring' },
        { name: 'Prototyping', level: 80, description: 'Interactive illusions' }
      ]
    },
    {
      icon: Gamepad2,
      title: 'GAME_DEVELOPMENT',
      color: 'from-red-500 to-orange-500',
      skills: [
        { name: 'Unity/C#', level: 70, description: 'Game engine mastery' },
        { name: 'WebGL/Three.js', level: 65, description: '3D web worlds' },
        { name: 'Game Logic', level: 85, description: 'Mechanic manipulation' },
        { name: 'Level Design', level: 75, description: 'World crafting' }
      ]
    }
  ];

  const getHealthBarColor = (level) => {
    if (level >= 80) return 'from-green-500 to-green-400';
    if (level >= 60) return 'from-yellow-500 to-yellow-400';
    return 'from-red-500 to-red-400';
  };

  return (
    <div>
        {skillCategories.map((category, categoryIndex) => (
        <motion.div
            key={category.title}
            initial={{ opacity: 0, x: categoryIndex % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: categoryIndex * 0.2 }}
            viewport={{ once: true }}
        >
            <div>

            <div>
                <div>
                <category.icon />
                </div>
                <h3>{category.title}</h3>
            </div>

            <div >
                {category.skills.map((skill, skillIndex) => (
                <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: (categoryIndex * 0.2) + (skillIndex * 0.1) }}
                    viewport={{ once: true }}
                >
                    <div>
                    <div>
                        <h4>{skill.name}</h4>
                        <p>{skill.description}</p>
                    </div>
                    <div>
                        <span>{skill.level}%</span>
                        <div>LVL</div>
                    </div>
                    </div>
                    
                    <div >
                    <div>
                        <motion.div
                        className={`h-full bg-gradient-to-r ${getHealthBarColor(skill.level)} relative`}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1.5, delay: (categoryIndex * 0.2) + (skillIndex * 0.1) + 0.5 }}
                        viewport={{ once: true }}
                        >
                        <div ></div>
                        </motion.div>
                    </div>
                    
                    <div>
                        {[...Array(10)].map((_, i) => (
                        <div
                            key={i}
                        />
                        ))}
                    </div>
                    </div>
                </motion.div>
                ))}
            </div>
            </div>
        </motion.div>
        ))}
    </div>
  );
}

export default Skill;
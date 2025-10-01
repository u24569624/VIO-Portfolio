import React from 'react';
import { motion } from 'motion/react';
import { Skull } from 'lucide-react';

function Project() {
  const projects = [
    {
      id: 1,
      title: 'NIGHTMARE_NAVIGATOR',
      description: 'A horror-themed web app that guides users through interactive scary stories with branching narratives.',
      tech: ['React', 'TypeScript', 'Motion', 'WebGL'],
      image: 'https://images.unsplash.com/photo-1723913961620-5d03606522f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9va3klMjBmb3Jlc3QlMjBkYXJrfGVufDF8fHx8MTc1OTMwODIyMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      status: 'COMPLETED',
      difficulty: 'EXPERT'
    },
    {
      id: 2,
      title: 'PIXEL_GRAVEYARD',
      description: 'Retro-styled game portfolio showcasing 8-bit horror games with authentic CRT monitor effects.',
      tech: ['JavaScript', 'Canvas API', 'CSS Grid', 'Audio Web API'],
      image: 'https://images.unsplash.com/photo-1625805866852-b2ab3e740530?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxyZXRybyUyMGFyY2FkZSUyMGdhbWVzfGVufDF8fHx8MTc1OTI3MTY4NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      status: 'IN_PROGRESS',
      difficulty: 'INTERMEDIATE'
    },
    {
      id: 3,
      title: 'SPECTRAL_UI_KIT',
      description: 'A comprehensive UI component library with ghostly animations and dark theme presets.',
      tech: ['React', 'Tailwind CSS', 'Storybook', 'Figma'],
      image: 'https://images.unsplash.com/photo-1629148769165-069e8a9e8a30?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwZ2FtaW5nJTIwc2V0dXAlMjBuZW9ufGVufDF8fHx8MTc1OTMwODIxOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      status: 'PLANNING',
      difficulty: 'BEGINNER'
    }
  ];
  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-black via-purple-950 to-gray-900 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,0,255,0.1),transparent_50%)]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4 text-white font-mono">
            <span className="text-purple-500">[</span>PROJECTS<span className="text-purple-500">]</span>
          </h2>
          <p className="text-gray-300 text-lg font-mono">
            &gt; Select a project to investigate...
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-red-500 mx-auto mt-4"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50, rotateX: -15 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.03, 
                rotateY: 5,
                transition: { duration: 0.3 }
              }}
              className="group relative"
            >
              <div>
                <div>
                  <div></div>
                  


                  <div>
                    <div>
                      <button>
                        Demo
                      </button>
                      <button>
                        Code
                      </button>
                    </div>
                  </div>
                </div>

                <div>
                  <div>
                    <Skull/>
                    <h3>{project.title}</h3>
                  </div>
                  
                  <p>
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div>
                    {project.tech.map((tech) => (
                      <span
                        key={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>

                  <button>
                    INVESTIGATE
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        </div>
        </section>
  );
}

export default Project;
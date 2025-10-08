import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { Terminal, Zap } from 'lucide-react';
import '../styles/Hero.css';
import Footer from '../components/Footer';

function Hero() {
  const [glitchText, setGlitchText] = useState('DEVELOPER');
    const [isGlitching, setIsGlitching] = useState(false);

  const glitchWords = ['HACKER', 'CODER', 'CREATOR', 'DEVELOPER'];

  useEffect(() => {
    const interval = setInterval(() => {
      setIsGlitching(true);
      let currentIndex = 0;

      const glitchInterval = setInterval(() =>{
        setGlitchText(glitchWords[currentIndex]);
        currentIndex++;

        if(currentIndex >= glitchWords.length){
          clearInterval(glitchInterval);
          setIsGlitching(false);
          setGlitchText('DEVELOPER');
        }
      }, 100);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50},
    visible: {
      opacity: 1,
      y: 0,
      transition : {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section id="home" className="hero-section">
  <div className="grid-background">
    <div className="grid-layer grid-horizontal"></div>
    <div className="grid-layer grid-vertical"></div>
  </div>

  <div className="hero-inner">
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="hero-content"
    >
      <motion.h1 className="hero-title">
        <motion.span
          className={`title-glitch ${isGlitching ? 'glitching' : ''}`}
          key={glitchText}
        >
          {glitchText}
        </motion.span>
      </motion.h1>

      <motion.p
        variants={itemVariants}
        className="hero-subtext"
        whileHover={{ scale: 1.2 }}
      >
        Creative Developer • Digital Artist • Storyteller
      </motion.p>

      <motion.p variants={itemVariants} className="hero-subtext">
        &gt;Blending code with creativity to craft immersive digital experiences. 
        From interactive animations to web applications that tell stories, 
        I bring imagination to life through technology.
      </motion.p>

      <motion.div variants={itemVariants} className="hero-footer">
        <p>&gt; Press any key to continue...</p>
        <div className="footer-cursor">_</div>
      </motion.div>
    </motion.div>
  </div>

  <div className="floating-particles">
    {[...Array(20)].map((_, i) => (
      <motion.div
        key={i}
        className="particle"
        animate={{
          x: [0, Math.random() * 100 - 50],
          y: [0, Math.random() * 100 - 50],
          opacity: [0, 1, 0],
        }}
        transition={{
          duration: Math.random() * 3 + 2,
          repeat: Infinity,
          delay: Math.random() * 2,
        }}
        style={{
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
        }}
      />
    ))}
  </div>

  <Footer />
</section>
  );
}

export default Hero;
import React from 'react';
import { useState, useEffect } from 'react';
import { motion } from 'motion/react';

function Hero() {
  return (
    <section class="hero">
        <div class="glitch-container">
            <h1>DEVELOPER</h1>
            <p class="Temp">##Will have a cool animation</p>
        </div>
        <p class="subtitle">Creative Developer • Digital Artist • Storyteller</p>
        <p class="hero-description">
            Blending code with creativity to craft immersive digital experiences. 
            From interactive animations to web applications that tell stories, 
            I bring imagination to life through technology.
        </p>
    </section>
  );
}

export default Hero;
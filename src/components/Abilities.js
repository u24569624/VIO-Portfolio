import React from 'react';
import { motion } from 'motion/react';
import {Zap, Brain, Gamepad2} from 'lucide-react';

function Abilities() {
  return (
    <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        viewport={{ once: true }}
    >
        <div >
        <h3>
            <span>&gt;</span> SPECIAL_ABILITIES
        </h3>
        
        <div>
            <div >
            <div>
                <Brain/>
            </div>
            <h4>PROBLEM_SOLVER</h4>
            <p>
                Debugging nightmares and turning bugs into features
            </p>
            </div>
            
            <div>
            <div>
                <Zap/>
            </div>
            <h4>FAST_LEARNER</h4>
            <p>
                Rapidly adapting to new technologies and frameworks
            </p>
            </div>
            
            <div>
            <div>
                <Gamepad2/>
            </div>
            <h4>GAME_MASTER</h4>
            <p>
                Creating immersive experiences that captivate users
            </p>
            </div>
        </div>
        </div>
    </motion.div>
  );
}

export default Abilities;
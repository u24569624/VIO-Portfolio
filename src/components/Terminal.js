import React from 'react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { Terminal, CheckCircle } from 'lucide-react';

function Term() {
    return(
            <div >
              <div >
                <div>
                  <div></div>
                  <div></div>
                  <div ></div>
                  <span>terminal.exe</span>
                </div>
              </div>
              
              <div >
                <div>
                  <span>$</span> whoami
                </div>
                <div>horror_game_developer</div>
                
                <div>
                  <span>$</span> cat availability.txt
                </div>
                <div>
                  Status: Available for freelance<br />
                  Timezone: EST (UTC-5)<br />
                  Response time: &lt; 24 hours
                </div>
                
                <div>
                  <span>$</span> ls specialties/
                </div>
                <div>
                  horror-ui-design/<br />
                  game-development/<br />
                  interactive-experiences/<br />
                  dark-web-themes/
                </div>
                
                <div>
                  <span>$</span>
                  <motion.span
                    animate={{ opacity: [1, 0] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                  >
                    _
                  </motion.span>
                </div>
              </div>
            </div>
    );
}

export default Term;
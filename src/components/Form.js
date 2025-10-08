import React from 'react';
import { motion } from 'motion/react';
import { useState } from 'react';
import {Send, CheckCircle } from 'lucide-react';

function Form() {
      const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsLoading(false);
    setIsSubmitted(true);
    
    // Reset form after showing success
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };
  return (
    <div className="form">
        <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true }}
        >
        <div>
            <div>
            <h3>SEND_MESSAGE</h3>
            </div>

            {isSubmitted ? (
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
            >
                <CheckCircle/>
                <h4>MESSAGE_SENT!</h4>
                <p>
                Your message has been transmitted to the void...
                </p>
            </motion.div>
            ) : (
            <form onSubmit={handleSubmit} >
                <div >
                <div>
                    <label >
                    &gt; NAME:
                    </label>
                    <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your alias..."
                    />
                </div>
                <div>
                    <label>
                    &gt; EMAIL:
                    </label>
                    <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your@email.com"
                    />
                </div>
                </div>

                <div>
                <label>
                    &gt; SUBJECT:
                </label>
                <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    placeholder="Project collaboration..."
                />
                </div>

                <div>
                <label >
                    &gt; MESSAGE:
                </label>
                <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    placeholder="Tell me about your project ideas..."
                />
                </div>

                <button
                type="submit"
                disabled={isLoading}
                >
                {isLoading ? (
                    <>
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    />
                    TRANSMITTING...
                    </>
                ) : (
                    <>
                    <Send/>
                    EXECUTE_SEND
                    </>
                )}
                </button>
            </form>
            )}
        </div>
        </motion.div>
        </div>
  );
}

export default Form;
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const GlitchText = ({ children, className = '' }) => {
  const [isGlitching, setIsGlitching] = useState(false);

  useEffect(() => {
    // Random glitch effect every 5-8 seconds
    const triggerGlitch = () => {
      setIsGlitching(true);
      setTimeout(() => setIsGlitching(false), 200);
    };

    const interval = setInterval(triggerGlitch, Math.random() * 3000 + 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`glitch-container ${className}`}>
      <motion.div
        className="glitch-text"
        animate={{
          x: isGlitching ? [0, -2, 2, -2, 0] : 0,
          opacity: isGlitching ? [1, 0.8, 1, 0.9, 1] : 1,
        }}
        transition={{
          duration: 0.2,
        }}
      >
        {children}
      </motion.div>
      {isGlitching && (
        <>
          <div className="glitch-layer glitch-layer-1">{children}</div>
          <div className="glitch-layer glitch-layer-2">{children}</div>
        </>
      )}
    </div>
  );
};

export default GlitchText;
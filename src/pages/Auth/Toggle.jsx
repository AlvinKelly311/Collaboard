import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Login from './Login';
import Signup from './Signup';

const Toggle = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-600" style={{ perspective: '1000px' }}>
      <div className="w-[320px] h-125 relative">
        <motion.div
          className="absolute w-full h-full"
          style={{ transformStyle: 'preserve-3d' }}
          animate={{ rotateY: isLogin ? 0 : 180 }}
          transition={{ duration: 0.8 }}
        >
          {/* Login Side */}
          <div className="absolute w-full h-full" style={{ backfaceVisibility: 'hidden' }}>
            <Login onToggle={() => setIsLogin(false)} />
          </div>

          {/* Signup Side */}
          <div
            className="absolute w-full h-full"
            style={{
              transform: 'rotateY(180deg)',
              backfaceVisibility: 'hidden',
            }}
          >
            <Signup onToggle={() => setIsLogin(true)} />
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Toggle;

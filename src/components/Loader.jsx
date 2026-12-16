import React from 'react';
import { motion } from 'framer-motion';

const Loader = () => {
  return (
    <div className="flex items-center justify-center min-h-[60vh] w-full bg-[#151F1D]">
      <motion.div
        className="w-12 h-12 border-[3px] border-[#2DD881] border-t-transparent rounded-full"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 0.9, ease: 'linear' }}
      />
    </div>
  );
};

export default Loader;

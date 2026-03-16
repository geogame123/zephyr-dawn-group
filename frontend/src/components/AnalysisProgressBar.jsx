import React from 'react';
import { motion } from 'framer-motion';

function AnalysisProgressBar({ progress }) {
  const clampedProgress = Math.min(100, Math.max(0, progress));

  return (
    <div className="w-full max-w-2xl mx-auto font-['Outfit']">
      <div className="relative h-4 rounded-2xl bg-[#0C1121]/60 backdrop-blur-sm border border-white/10 overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-[#6AF0FF] via-[#F35CFF] to-[#FC40B1]"
          initial={{ width: 0 }}
          animate={{ width: `${clampedProgress}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
        <motion.div
          className="absolute inset-0 opacity-60"
          animate={{
            boxShadow: [
              '0 0 12px #6AF0FF',
              '0 0 24px #F35CFF',
              '0 0 12px #6AF0FF'
            ]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
      </div>
      <div className="mt-3 flex items-center justify-between text-white">
        <span className="text-sm font-medium">جاري التحليل...</span>
        <motion.span
          className="text-sm font-semibold text-[#6AF0FF]"
          key={clampedProgress}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {Math.round(clampedProgress)}%
        </motion.span>
      </div>
    </div>
  );
}

export default AnalysisProgressBar;
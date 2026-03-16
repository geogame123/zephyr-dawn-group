import React from 'react';
import { motion } from 'framer-motion';

const GlowButton = ({ children, onClick, variant = 'primary', loading = false }) => {
  const baseStyles = 'relative inline-flex items-center justify-center px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-300 rounded-2xl overflow-hidden focus:outline-none focus:ring-4';
  
  const variants = {
    primary: 'bg-[#6AF0FF] text-[#0C1121] hover:bg-[#5DE1F0] focus:ring-[#6AF0FF]/30 active:scale-95',
    secondary: 'bg-[#F35CFF] text-white hover:bg-[#E24DEE] focus:ring-[#F35CFF]/30 active:scale-95',
    accent: 'bg-[#FC40B1] text-white hover:bg-[#EB309F] focus:ring-[#FC40B1]/30 active:scale-95',
  };

  const glowShadows = {
    primary: 'shadow-[0_0_20px_rgba(106,240,255,0.5),0_0_40px_rgba(106,240,255,0.3)] hover:shadow-[0_0_30px_rgba(106,240,255,0.7),0_0_60px_rgba(106,240,255,0.5)]',
    secondary: 'shadow-[0_0_20px_rgba(243,92,255,0.5),0_0_40px_rgba(243,92,255,0.3)] hover:shadow-[0_0_30px_rgba(243,92,255,0.7),0_0_60px_rgba(243,92,255,0.5)]',
    accent: 'shadow-[0_0_20px_rgba(252,64,177,0.5),0_0_40px_rgba(252,64,177,0.3)] hover:shadow-[0_0_30px_rgba(252,64,177,0.7),0_0_60px_rgba(252,64,177,0.5)]',
  };

  return (
    <motion.button
      onClick={onClick}
      disabled={loading}
      className={`${baseStyles} ${variants[variant]} ${glowShadows[variant]} ${loading ? 'opacity-75 cursor-wait' : ''} font-['Outfit']`}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <span className="relative z-10 flex items-center gap-2">
        {loading && (
          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
        )}
        {children}
      </span>
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 translate-x-[-150%] group-hover:translate-x-[150%] transition-transform duration-700" />
    </motion.button>
  );
};

export default GlowButton;
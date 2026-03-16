import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function AnalysisHistoryList({ history = [], onSelect }) {
  const formatDate = (iso) => {
    const date = new Date(iso);
    return date.toLocaleDateString('ar-EG', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  return (
    <div className="w-full font-['Outfit']">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, staggerChildren: 0.1 }}
        className="grid gap-6 md:gap-8"
      >
        {history.map((item, idx) => (
          <motion.div
            key={item.id}
            onClick={() => onSelect?.(item)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="relative bg-[#0C1121]/60 backdrop-blur-xl rounded-2xl border border-white/10 p-6 cursor-pointer group overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#F35CFF]/10 via-transparent to-[#6AF0FF]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-4 md:gap-6">
              <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br from-[#F35CFF] to-[#FC40B1] flex items-center justify-center shadow-[0_0_20px_rgba(243,92,255,0.4)]">
                <Icon name="Brain" className="w-7 h-7 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-white text-lg md:text-xl font-semibold mb-1">{item.title}</h3>
                <p className="text-gray-300 text-sm md:text-base">{item.summary}</p>
              </div>
              <div className="flex items-center gap-3 text-gray-400 text-sm">
                <span>{formatDate(item.date)}</span>
                <div className="hidden md:flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6AF0FF]" />
                  <span>{item.platform}</span>
                </div>
              </div>
              <div className="flex-shrink-0">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-[#6AF0FF]/20 transition-colors duration-300">
                  <Icon name="ChevronLeft" className="w-5 h-5 text-[#6AF0FF] group-hover:text-white transition-colors duration-300" />
                </div>
              </div>
            </div>
            <div className="mt-4 md:hidden flex items-center gap-2 text-gray-400 text-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[#6AF0FF]" />
              <span>{item.platform}</span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
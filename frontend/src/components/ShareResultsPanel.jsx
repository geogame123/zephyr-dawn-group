import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function ShareResultsPanel({ result, onShare }) {
  const [selectedPlatform, setSelectedPlatform] = useState(null);
  const [copied, setCopied] = useState(false);

  const platforms = [
    { id: 'twitter', name: 'Twitter', icon: 'Twitter', color: '#1DA1F2', glow: 'shadow-[0_0_12px_#1DA1F2]' },
    { id: 'instagram', name: 'Instagram', icon: 'Instagram', color: '#E4405F', glow: 'shadow-[0_0_12px_#E4405F]' },
    { id: 'linkedin', name: 'LinkedIn', icon: 'Linkedin', color: '#0077B5', glow: 'shadow-[0_0_12px_#0077B5]' },
    { id: 'facebook', name: 'Facebook', icon: 'Facebook', color: '#1877F2', glow: 'shadow-[0_0_12px_#1877F2]' },
    { id: 'whatsapp', name: 'WhatsApp', icon: 'MessageCircle', color: '#25D366', glow: 'shadow-[0_0_12px_#25D366]' },
    { id: 'copy', name: 'Copy Link', icon: 'Link', color: '#6AF0FF', glow: 'shadow-[0_0_12px_#6AF0FF]' }
  ];

  const handleShare = (platform) => {
    setSelectedPlatform(platform);
    if (platform === 'copy') {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
    if (onShare) onShare(platform);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="w-full max-w-4xl mx-auto p-6 md:p-8"
    >
      <div className="relative bg-[rgba(12,17,33,0.6)] backdrop-blur-xl rounded-2xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.3)] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#F35CFF]/10 via-transparent to-[#6AF0FF]/10 pointer-events-none" />
        
        <div className="relative z-10 p-6 md:p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl md:text-3xl font-bold text-white font-['Outfit']">شارك نتائجك</h2>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-all duration-300 cursor-pointer"
            >
              <Icon name="X" className="w-5 h-5 text-white/60" />
            </motion.div>
          </div>

          <div className="mb-8">
            <div className="bg-black/20 rounded-2xl p-6 border border-white/10">
              <div className="flex items-start gap-4">
                <img
                  src="https://images.pexels.com/photos/8442278/pexels-photo-8442278.jpeg"
                  alt="نتيجة التحليل"
                  className="w-24 h-24 rounded-2xl object-cover border-2 border-white/20"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://placehold.co/150x150/1a1a2e/eaeaea?text=Result';
                  }}
                />
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-white font-['Outfit'] mb-2">{result?.title || 'تحليل الشخصية'}</h3>
                  <p className="text-white/70 text-sm leading-relaxed">{result?.summary || 'اكتشف ملامح شخصيتك الفريدة من خلال الذكاء الاصطناعي'}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
            <AnimatePresence>
              {platforms.map((platform) => (
                <motion.button
                  key={platform.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ 
                    scale: 1.05,
                    backgroundColor: platform.color + '20'
                  }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleShare(platform.id)}
                  className={`
                    relative p-4 rounded-2xl border border-white/10 
                    bg-white/5 hover:border-white/20 transition-all duration-300
                    ${selectedPlatform === platform.id ? platform.glow : ''}
                  `}
                >
                  <div className="flex flex-col items-center gap-3">
                    <div 
                      className="w-12 h-12 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: platform.color + '20' }}
                    >
                      <Icon 
                        name={platform.icon} 
                        className="w-6 h-6" 
                        style={{ color: platform.color }}
                      />
                    </div>
                    <span className="text-white/80 text-sm font-medium font-['Outfit']">
                      {platform.name}
                    </span>
                  </div>
                  {selectedPlatform === platform.id && (
                    <motion.div
                      layoutId="selected"
                      className="absolute inset-0 rounded-2xl border-2"
                      style={{ borderColor: platform.color }}
                      initial={false}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </motion.button>
              ))}
            </AnimatePresence>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex-1 py-3 px-6 rounded-2xl bg-gradient-to-r from-[#F35CFF] to-[#FC40B1] text-white font-semibold font-['Outfit'] shadow-[0_4px_20px_rgba(243,92,255,0.4)] hover:shadow-[0_6px_24px_rgba(243,92,255,0.6)] transition-all duration-300"
            >
              تحميل الصورة
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex-1 py-3 px-6 rounded-2xl bg-white/10 border border-white/20 text-white font-semibold font-['Outfit'] hover:bg-white/20 transition-all duration-300"
            >
              مشاركة النص
            </motion.button>
          </div>

          {copied && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mt-4 p-3 rounded-xl bg-[#6AF0FF]/20 border border-[#6AF0FF]/30 text-center"
            >
              <span className="text-[#6AF0FF] font-medium font-['Outfit']">تم نسخ الرابط بنجاح!</span>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
import React from 'react';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const providerIcons = {
  twitter: 'Twitter',
  instagram: 'Instagram',
  facebook: 'Facebook',
  linkedin: 'Linkedin',
  tiktok: 'Music',
  snapchat: 'MessageCircle',
  youtube: 'Youtube',
  discord: 'MessageSquare',
};

const providerLabels = {
  twitter: 'Twitter',
  instagram: 'Instagram',
  facebook: 'Facebook',
  linkedin: 'LinkedIn',
  tiktok: 'TikTok',
  snapchat: 'Snapchat',
  youtube: 'YouTube',
  discord: 'Discord',
};

export default function SocialAccountCard({ provider, status, onConnect, onDisconnect }) {
  const isConnected = status === 'connected';
  const iconKey = providerIcons[provider] || 'HelpCircle';
  const label = providerLabels[provider] || provider;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-[#0C1121]/60 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-[0_0_24px_rgba(111,240,255,0.12)] hover:shadow-[0_0_32px_rgba(243,92,255,0.18)] transition-all duration-300 group"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <motion.div
            whileHover={{ scale: 1.1, rotate: 8 }}
            transition={{ type: 'spring', stiffness: 400 }}
            className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
              isConnected
                ? 'bg-gradient-to-br from-[#6AF0FF]/20 to-[#F35CFF]/20 border border-white/20'
                : 'bg-white/5 border border-white/10'
            }`}
          >
            <Icon
              name={iconKey}
              className={`w-7 h-7 ${
                isConnected ? 'text-[#6AF0FF]' : 'text-white/60'
              }`}
            />
          </motion.div>
          <div>
            <h3 className="text-white font-['Outfit'] text-lg font-semibold">{label}</h3>
            <p className="text-white/60 text-sm">
              {isConnected ? 'متصل' : 'غير متصل'}
            </p>
          </div>
        </div>

        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={isConnected ? onDisconnect : onConnect}
          className={`px-5 py-2.5 rounded-2xl font-['Outfit'] font-medium text-sm transition-all duration-300 ${
            isConnected
              ? 'bg-white/10 text-white border border-white/20 hover:bg-white/20 hover:border-white/30'
              : 'bg-gradient-to-r from-[#F35CFF] to-[#6AF0FF] text-black hover:from-[#FC40B1] hover:to-[#5E6AD2] shadow-[0_0_16px_rgba(243,92,255,0.4)] hover:shadow-[0_0_24px_rgba(111,240,255,0.6)]'
          }`}
        >
          {isConnected ? 'قطع الاتصال' : 'ربط الحساب'}
        </motion.button>
      </div>

      <div className="mt-4 flex items-center gap-2">
        <div
          className={`w-2.5 h-2.5 rounded-full ${
            isConnected ? 'bg-[#6AF0FF]' : 'bg-white/30'
          }`}
        />
        <span className="text-white/70 text-xs font-['Inter']">
          {isConnected ? 'جاري المزامنة' : 'غير مرتبط'}
        </span>
      </div>
    </motion.div>
  );
}
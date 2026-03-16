import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import AnalysisProgressBar from '../components/AnalysisProgressBar';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const statusMessages = [
  'جارٍ تحليل شخصيتك...',
  'نستكشف تفاعلاتك الاجتماعية...',
  'نقوم بتحليل أنماط تواصلك...',
  'نكشف عن ملامح شخصيتك الفريدة...',
  'نستخرج نقاط قوتك واهتماماتك...',
  'نقوم بإعداد توصيات مخصصة لك...'
];

const generateMockProgress = () => {
  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 15 + 5;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
    }
  }, 500);
  return () => clearInterval(interval);
};

export default function AnalysisLoading() {
  const [progress, setProgress] = useState(0);
  const [currentMessage, setCurrentMessage] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        const next = prev + Math.random() * 12 + 3;
        return next >= 100 ? 100 : next;
      });
    }, 600);

    const messageInterval = setInterval(() => {
      setCurrentMessage(prev => (prev + 1) % statusMessages.length);
    }, 2500);

    return () => {
      clearInterval(progressInterval);
      clearInterval(messageInterval);
    };
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      setTimeout(() => {
        setIsComplete(true);
        setTimeout(() => navigate('/dashboard'), 1500);
      }, 800);
    }
  }, [progress, navigate]);

  return (
    <div className="min-h-screen bg-[#0C1121] font-['Outfit'] overflow-hidden">
      <Header />
      
      <main className="container mx-auto px-4 md:px-6 py-20 flex flex-col items-center justify-center min-h-[calc(100vh-80px)]">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="relative w-full max-w-4xl"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#F35CFF]/20 via-transparent to-[#6AF0FF]/20 rounded-3xl blur-3xl" />
          
          <div className="relative bg-[#0C1121]/60 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 md:p-12 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-8"
            >
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#6AF0FF]/20 to-[#F35CFF]/20 border border-white/20 flex items-center justify-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                >
                  <Icon name="Brain" className="w-12 h-12 text-[#6AF0FF]" />
                </motion.div>
              </div>
              
              <AnimatePresence mode="wait">
                <motion.h1
                  key={currentMessage}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="text-3xl md:text-5xl font-bold text-white mb-4"
                >
                  {statusMessages[currentMessage]}
                </motion.h1>
              </AnimatePresence>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mb-12"
            >
              <AnalysisProgressBar progress={progress} />
            </motion.div>

            <AnimatePresence>
              {isComplete && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, type: 'spring' }}
                  className="mb-8"
                >
                  <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-[#6AF0FF] to-[#F35CFF] flex items-center justify-center shadow-[0_0_24px_rgba(106,240,255,0.5)]">
                    <Icon name="Check" className="w-10 h-10 text-white" />
                  </div>
                  <p className="text-xl text-white mt-4 font-semibold">اكتمل التحليل!</p>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4"
            >
              {['Twitter', 'Instagram', 'Facebook', 'Linkedin'].map((platform, idx) => (
                <motion.div
                  key={platform}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 0.6, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 + idx * 0.1 }}
                  whileHover={{ opacity: 1, scale: 1.05 }}
                  className="p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col items-center gap-2"
                >
                  <Icon name={platform} className="w-6 h-6 text-[#6AF0FF]" />
                  <span className="text-xs text-white/70">{platform}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ duration: 2, repeat: Infinity, repeatType: 'reverse' }}
          className="fixed inset-0 pointer-events-none"
        >
          <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-[#F35CFF]/20 blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-[#6AF0FF]/20 blur-3xl" />
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
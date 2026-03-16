import React, { useState } from 'react';
import { faker } from '@faker-js/faker';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import AnalysisHistoryList from '../components/AnalysisHistoryList';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  fullName: () => faker.person?.fullName?.() || 'سارة أحمد',
  email: () => faker.internet?.email?.() || 'sarah@example.com',
  avatar: () => 'https://placehold.co/150x150/e2e8f0/64748b?text=User',
  jobTitle: () => faker.person?.jobTitle?.() || 'مصممة تجربة المستخدم',
  companyName: () => faker.company?.name?.() || 'شركة الإبداع الرقمي',
  recentDate: () => faker.date?.recent?.()?.toISOString?.() || new Date().toISOString(),
  sentence: () => faker.lorem?.sentence?.() || 'تحليل شامل لشخصيتك الرقمية',
  personalityType: () => faker.helpers?.arrayElement?.(['المبدع', 'المنطقي', 'الاجتماعي', 'الرائد']) || 'المبدع',
  keyTrait: () => faker.helpers?.arrayElement?.(['الإبداع', 'القيادة', 'التحليل', 'التواصل', 'الابتكار']) || 'الإبداع',
  platform: () => faker.helpers?.arrayElement?.(['إنستغرام', 'تويتر', 'لينكدإن', 'تيك توك']) || 'إنستغرام',
};

const generateMockHistory = (count = 8) => {
  return Array.from({ length: count }, () => ({
    id: fake.uuid(),
    title: fake.sentence(),
    summary: `تحليل شخصية من ${fake.platform()} - ${fake.personalityType()}`,
    date: fake.recentDate(),
    platform: fake.platform(),
    personality_type: fake.personalityType(),
    key_traits: Array.from({ length: 3 }, () => fake.keyTrait()),
  }));
};

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function ProfileHistory() {
  const [currentUser] = useState(() => ({
    id: fake.uuid(),
    name: fake.fullName(),
    email: fake.email(),
    avatar: fake.avatar(),
    jobTitle: fake.jobTitle(),
    company: fake.companyName(),
  }));

  const [history] = useState(() => generateMockHistory(8));
  const [selectedAnalysis, setSelectedAnalysis] = useState(null);

  const handleSelectAnalysis = (analysis) => {
    setSelectedAnalysis(analysis);
  };

  const handleLogout = () => {
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen bg-[#0C1121] font-['Outfit']">
      <Header currentUser={currentUser} onLogout={handleLogout} />

      <main className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="max-w-6xl mx-auto space-y-12 md:space-y-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative bg-[#0C1121]/60 backdrop-blur-xl rounded-2xl border border-white/10 p-8 md:p-12 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#F35CFF]/10 via-transparent to-[#6AF0FF]/10" />
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="relative"
              >
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-32 h-32 rounded-2xl object-cover border-4 border-white/20 shadow-[0_0_30px_rgba(243,92,255,0.3)]"
                  onError={(e) => (e.target.src = 'https://placehold.co/150x150/e2e8f0/64748b?text=User')}
                />
                <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-gradient-to-br from-[#F35CFF] to-[#FC40B1] flex items-center justify-center shadow-[0_0_20px_rgba(243,92,255,0.5)]">
                  <Icon name="Sparkles" className="w-5 h-5 text-white" />
                </div>
              </motion.div>

              <div className="flex-1 text-center md:text-right">
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="text-3xl md:text-4xl font-bold text-white mb-2"
                >
                  {currentUser.name}
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  className="text-[#6AF0FF] text-lg mb-4"
                >
                  {currentUser.jobTitle}
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.7 }}
                  className="flex flex-col md:flex-row gap-4 justify-center md:justify-end"
                >
                  <div className="flex items-center gap-2 text-gray-300">
                    <Icon name="Mail" className="w-4 h-4" />
                    <span>{currentUser.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-300">
                    <Icon name="Building" className="w-4 h-4" />
                    <span>{currentUser.company}</span>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-white">سجل التحليلات</h2>
              <div className="px-4 py-2 bg-white/5 backdrop-blur rounded-2xl border border-white/10">
                <span className="text-[#6AF0FF] font-medium">{history.length} تحليلات</span>
              </div>
            </div>

            <AnalysisHistoryList history={history} onSelect={handleSelectAnalysis} />
          </motion.div>
        </motion.div>
      </main>

      <Footer />

      <AnimatePresence>
        {selectedAnalysis && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedAnalysis(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 20 }}
              className="bg-[#0C1121]/90 backdrop-blur-xl rounded-2xl border border-white/20 p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-white">{selectedAnalysis.title}</h3>
                <button
                  onClick={() => setSelectedAnalysis(null)}
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors duration-300"
                >
                  <Icon name="X" className="w-5 h-5 text-white" />
                </button>
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white/5 backdrop-blur rounded-2xl p-4 border border-white/10">
                    <div className="flex items-center gap-2 mb-2">
                      <Icon name="Brain" className="w-5 h-5 text-[#F35CFF]" />
                      <span className="text-gray-300">نوع الشخصية</span>
                    </div>
                    <p className="text-white text-lg font-semibold">{selectedAnalysis.personality_type}</p>
                  </div>

                  <div className="bg-white/5 backdrop-blur rounded-2xl p-4 border border-white/10">
                    <div className="flex items-center gap-2 mb-2">
                      <Icon name="Calendar" className="w-5 h-5 text-[#6AF0FF]" />
                      <span className="text-gray-300">تاريخ التحليل</span>
                    </div>
                    <p className="text-white text-lg font-semibold">
                      {new Date(selectedAnalysis.date).toLocaleDateString('ar-EG')}
                    </p>
                  </div>
                </div>

                <div className="bg-white/5 backdrop-blur rounded-2xl p-6 border border-white/10">
                  <div className="flex items-center gap-2 mb-4">
                    <Icon name="Star" className="w-5 h-5 text-[#FC40B1]" />
                    <span className="text-white font-semibold">السمات الرئيسية</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedAnalysis.key_traits.map((trait, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-gradient-to-r from-[#F35CFF]/20 to-[#6AF0FF]/20 text-white rounded-full text-sm border border-white/10"
                      >
                        {trait}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-white/5 backdrop-blur rounded-2xl p-6 border border-white/10">
                  <div className="flex items-center gap-2 mb-4">
                    <Icon name="Share2" className="w-5 h-5 text-[#6AF0FF]" />
                    <span className="text-white font-semibold">المنصة المصدر</span>
                  </div>
                  <p className="text-gray-300">{selectedAnalysis.platform}</p>
                </div>
              </div>

              <div className="mt-8 flex gap-4">
                <button
                  onClick={() => setSelectedAnalysis(null)}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-[#F35CFF] to-[#FC40B1] text-white rounded-2xl font-medium shadow-[0_0_20px_rgba(243,92,255,0.4)] hover:shadow-[0_0_30px_rgba(243,92,255,0.6)] active:scale-95 transition-all duration-300"
                >
                  إغلاق
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
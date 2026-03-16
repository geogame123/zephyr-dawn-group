import React, { useState, useEffect } from 'react';
import { faker } from '@faker-js/faker';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ResultSummaryCard from '../components/ResultSummaryCard';
import ShareResultsPanel from '../components/ShareResultsPanel';
import GlowButton from '../components/GlowButton';
import { Link } from 'react-router-dom';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  personalityType: () => faker.helpers?.arrayElement?.(['المبدع', 'التحليلي', 'الاجتماعي', 'القيادي']) || 'المبدع',
  interests: () => Array.from({ length: 4 }, () => faker.commerce?.productName?.() || 'تقنية'),
  strengths: () => Array.from({ length: 3 }, () => faker.company?.catchPhrase?.() || 'قوة التواصل'),
  weaknesses: () => Array.from({ length: 2 }, () => faker.lorem?.sentence?.() || 'الاندفاع أحيانًا') || 'الاندفاع أحيانًا',
  recommendations: () => Array.from({ length: 3 }, () => faker.lorem?.paragraph?.() || 'خصص وقتًا للتفكير العميق'),
  recentDate: () => faker.date?.recent?.()?.toISOString?.() || new Date().toISOString(),
};

const generateMockResult = () => ({
  id: fake.uuid(),
  personalityType: fake.personalityType(),
  interests: fake.interests(),
  strengths: fake.strengths(),
  weaknesses: fake.weaknesses(),
  recommendations: fake.recommendations(),
  completedAt: fake.recentDate(),
});

export default function ResultsDashboard() {
  const [currentUser] = useState({
    id: fake.uuid(),
    name: 'أحمد محمد',
    avatar: 'https://placehold.co/150x150/e2e8f0/64748b?text=User',
  });
  const [result] = useState(() => generateMockResult());
  const [shareResult] = useState({
    title: 'تحليل شخصيتي - ' + result.personalityType,
    summary: 'اكتشف ملامح شخصيتك الفريدة من خلال الذكاء الاصطناعي',
  });

  const handleShare = (platform) => {
    console.log('Sharing to:', platform);
  };

  const handleLogout = () => {
    console.log('Logout');
  };

  return (
    <div className="min-h-screen bg-[#0C1121] font-['Outfit']">
      <Header currentUser={currentUser} onLogout={handleLogout} />
      
      <main className="container mx-auto px-4 md:px-6 py-12 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">لوحة النتائج</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">رؤية شاملة لتحليل شخصيتك بناءً على بياناتك وتفاعلاتك</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 md:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <ResultSummaryCard {...result} />
            <div className="mt-8 flex justify-center">
              <Link to="/profile">
                <GlowButton variant="secondary">عرض التحاليل السابقة</GlowButton>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-1"
          >
            <ShareResultsPanel result={shareResult} onShare={handleShare} />
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
import { lazy, Suspense, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '../components/Header';
import SocialAccountCard from '../components/SocialAccountCard';
import GlowButton from '../components/GlowButton';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  recentDate: () => faker.date?.recent?.()?.toISOString?.() || new Date().toISOString(),
  pastDate: () => faker.date?.past?.()?.toISOString?.() || new Date().toISOString(),
  sentence: () => faker.lorem?.sentence?.() || 'Sample sentence',
  paragraph: () => faker.lorem?.paragraph?.() || 'Sample paragraph',
  firstName: () => faker.person?.firstName?.() || 'John',
  lastName: () => faker.person?.lastName?.() || 'Doe',
  email: () => faker.internet?.email?.() || 'user@example.com',
  avatar: () => 'https://placehold.co/150x150/e2e8f0/64748b?text=User',
  companyName: () => faker.company?.name?.() || 'Acme Inc.',
  catchPhrase: () => faker.company?.catchPhrase?.() || 'Innovative solutions',
  int: (opts = { min: 1, max: 100 }) => faker.number?.int?.(opts) || Math.floor(Math.random() * 100),
};

const generateMockConnections = () => [
  { id: fake.uuid(), provider: 'twitter', status: 'connected', connectedAt: fake.pastDate() },
  { id: fake.uuid(), provider: 'instagram', status: 'disconnected' },
  { id: fake.uuid(), provider: 'facebook', status: 'connected', connectedAt: fake.pastDate() },
  { id: fake.uuid(), provider: 'linkedin', status: 'disconnected' },
];

const Footer = lazy(() => import('../components/Footer'));

export default function ConnectAccounts() {
  const navigate = useNavigate();
  const [currentUser] = useState(() => ({
    id: fake.uuid(),
    name: `${fake.firstName()} ${fake.lastName()}`,
    email: fake.email(),
    avatar: fake.avatar(),
  }));

  const [connections, setConnections] = useState(() => generateMockConnections());
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const connectedCount = connections.filter(c => c.status === 'connected').length;

  const handleConnect = (provider) => {
    setConnections(prev => prev.map(c => 
      c.provider === provider 
        ? { ...c, status: 'connected', connectedAt: new Date().toISOString() }
        : c
    ));
  };

  const handleDisconnect = (provider) => {
    setConnections(prev => prev.map(c => 
      c.provider === provider 
        ? { ...c, status: 'disconnected', connectedAt: null }
        : c
    ));
  };

  const handleStartAnalysis = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      navigate('/dashboard');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#0C1121] font-['Outfit']">
      <Header currentUser={currentUser} onLogout={() => navigate('/')} />
      
      <main className="container mx-auto px-4 md:px-6 py-12 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            ربط الحسابات
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            قم بربط حساباتك الاجتماعية لتمكين الذكاء الاصطناعي من تحليل شخصيتك بدقة
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="grid gap-6 md:gap-8">
            {connections.map((connection, idx) => (
              <motion.div
                key={connection.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <SocialAccountCard
                  provider={connection.provider}
                  status={connection.status}
                  onConnect={() => handleConnect(connection.provider)}
                  onDisconnect={() => handleDisconnect(connection.provider)}
                />
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-12 text-center"
          >
            <GlowButton
              onClick={handleStartAnalysis}
              disabled={connectedCount === 0 || isAnalyzing}
              loading={isAnalyzing}
              variant="primary"
            >
              <Icon name="Brain" className="w-5 h-5" />
              ابدأ التحليل
            </GlowButton>
            
            {connectedCount === 0 && (
              <p className="text-gray-400 text-sm mt-4">
                يرجى ربط حساب واحد على الأقل لبدء التحليل
              </p>
            )}
          </motion.div>
        </motion.div>
      </main>

      <Suspense fallback={<div className="h-32" />}>
        <Footer />
      </Suspense>
    </div>
  );
}
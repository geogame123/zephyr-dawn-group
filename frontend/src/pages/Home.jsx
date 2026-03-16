import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import GlowButton from '../components/GlowButton';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const Footer = lazy(() => import('../components/Footer'));

const socialPlatforms = [
  { id: 'twitter', name: 'Twitter', icon: 'Twitter', color: '#1DA1F2' },
  { id: 'instagram', name: 'Instagram', icon: 'Instagram', color: '#E4405F' },
  { id: 'facebook', name: 'Facebook', icon: 'Facebook', color: '#1877F2' },
  { id: 'linkedin', name: 'LinkedIn', icon: 'Linkedin', color: '#0077B5' },
  { id: 'tiktok', name: 'TikTok', icon: 'Music', color: '#000000' },
  { id: 'snapchat', name: 'Snapchat', icon: 'MessageCircle', color: '#FFFC00' }
];

const features = [
  {
    icon: 'Brain',
    title: 'تحليل ذكي',
    description: 'ذكاء اصطناعي متقدم لفهم عميق لشخصيتك من خلال تفاعلاتك'
  },
  {
    icon: 'TrendingUp',
    title: 'رؤى دقيقة',
    description: 'توصيات مخصصة لتطوير ذاتك بناءً على نقاط قوتك ومجالات التحسن'
  },
  {
    icon: 'Shield',
    title: 'خصوصية محمية',
    description: 'بياناتك محمية بتشفير عسكري ولا تُشارك مع جهات خارجية'
  },
  {
    icon: 'Zap',
    title: 'نتائج فورية',
    description: 'احصل على تحليلك الشخصي خلال دقائق من ربط حساباتك'
  }
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0C1121] text-white font-['Outfit']">
      <Header />
      
      <main>
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#0C1121] via-[#0C1121] to-[#1a1a3a]" />
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#F35CFF] rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#6AF0FF] rounded-full blur-3xl animate-pulse delay-1000" />
          </div>
          
          <div className="relative container mx-auto px-4 md:px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-4xl mx-auto"
            >
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 bg-gradient-to-r from-[#F35CFF] via-[#6AF0FF] to-[#FC40B1] bg-clip-text text-transparent">
                اكتشف شخصيتك
              </h1>
              <h2 className="text-xl md:text-2xl lg:text-3xl text-gray-300 mb-8">
                من خلال الذكاء الاصطناعي وتحليل تفاعلاتك على وسائل التواصل
              </h2>
              <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto">
                اربط حساباتك الاجتماعية واحصل على تحليل عميق لشخصيتك، نقاط قوتك، ومجالات تطويرك مع توصيات مخصصة
              </p>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <Link to="/connect">
                  <GlowButton variant="primary">
                    ابدأ رحلتك الآن
                  </GlowButton>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </section>

        <section className="py-20 md:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-4">منصات مدعومة</h2>
              <p className="text-gray-400 text-lg">نحن ندعم أكبر شبكات التواصل الاجتماعي</p>
            </motion.div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {socialPlatforms.map((platform, index) => (
                <motion.div
                  key={platform.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group relative bg-[#0C1121]/60 backdrop-blur-xl rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300 hover:shadow-[0_0_20px_rgba(111,240,255,0.3)]"
                >
                  <div className="flex flex-col items-center gap-4">
                    <div 
                      className="w-16 h-16 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                      style={{ backgroundColor: platform.color + '20' }}
                    >
                      <Icon name={platform.icon} className="w-8 h-8" style={{ color: platform.color }} />
                    </div>
                    <span className="text-white font-medium">{platform.name}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 md:py-32 bg-gradient-to-b from-transparent to-[#0C1121]/80">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-4">لماذا تختارنا؟</h2>
              <p className="text-gray-400 text-lg">مميزات تجعلنا مختلفين</p>
            </motion.div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-[#0C1121]/60 backdrop-blur-xl rounded-2xl p-8 border border-white/10 hover:border-white/20 transition-all duration-300 hover:shadow-[0_0_24px_rgba(243,92,255,0.2)] group"
                >
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#F35CFF]/20 to-[#6AF0FF]/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Icon name={feature.icon} className="w-8 h-8 text-[#6AF0FF]" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-gray-400">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 md:py-32">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="max-w-3xl mx-auto"
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-6">
                جاهز لاكتشاف شخصيتك؟
              </h2>
              <p className="text-xl text-gray-400 mb-12">
 انضم إلى آلاف المستخدمين الذين اكتشفوا أبعادًا جديدة من شخصياتهم
              </p>
              <Link to="/connect">
                <GlowButton variant="accent">
                  ابدأ الآن مجانًا
                </GlowButton>
              </Link>
            </motion.div>
          </div>
        </section>
      </main>

      <Suspense fallback={<div className="h-96" />}>
        <Footer />
      </Suspense>
    </div>
  );
}
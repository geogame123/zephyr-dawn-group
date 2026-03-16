import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import * as Icons from 'lucide-react'
import { faker } from '@faker-js/faker'
import Header from '../components/Header'
import Footer from '../components/Footer'
import ShareResultsPanel from '../components/ShareResultsPanel'

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  sentence: () => faker.lorem?.sentence?.() || 'اكتشف ملامح شخصيتك الفريدة من خلال الذكاء الاصطناعي',
  paragraph: () => faker.lorem?.paragraph?.() || 'نتائج تحليل الشخصية بناءً على تفاعلاتك الرقمية',
  recentDate: () => faker.date?.recent?.()?.toISOString?.() || new Date().toISOString()
}

const generateMockResult = () => ({
  id: fake.uuid(),
  title: 'تحليل الشخصية الكامل',
  summary: fake.sentence(),
  description: fake.paragraph(),
  createdAt: fake.recentDate(),
  image: 'https://images.pexels.com/photos/8442278/pexels-photo-8442278.jpeg'
})

export default function ShareResults() {
  const [currentUser] = useState({ name: 'أحمد', avatar: 'https://placehold.co/150x150/e2e8f0/64748b?text=User' })
  const [result] = useState(() => generateMockResult())
  const [sharing, setSharing] = useState(false)

  const handleShare = (platform) => {
    setSharing(true)
    setTimeout(() => setSharing(false), 1500)
  }

  return (
    <div className="min-h-screen bg-[#0C1121] text-white font-['Outfit']">
      <Header currentUser={currentUser} />
      
      <main className="container mx-auto px-4 md:px-6 py-12 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-[#F35CFF] to-[#6AF0FF] bg-clip-text text-transparent mb-4">
            شارك نتائجك مع العالم
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            اعرض شخصيتك الفريدة أمام الجميع وابدأ محادثات ممتعة حول الذكاء الاصطناعي وتحليل الشخصية
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <img
              src={result.image}
              alt="نتيجة التحليل"
              className="w-full h-80 object-cover rounded-2xl border border-white/10 shadow-[0_0_32px_#F35CFF30]"
              onError={(e) => (e.target.src = 'https://placehold.co/800x600/1a1a2e/eaeaea?text=Result')}
            />
            <div className="mt-6 bg-[#0C1121]/60 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
              <h2 className="text-2xl font-bold mb-2">{result.title}</h2>
              <p className="text-gray-300">{result.description}</p>
              <div className="mt-4 flex items-center gap-2 text-sm text-gray-400">
                <Icons.Calendar className="w-4 h-4" />
                <span>{new Date(result.createdAt).toLocaleDateString('ar-EG')}</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <ShareResultsPanel result={result} onShare={handleShare} />
            
            <div className="mt-8 bg-[#0C1121]/40 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
              <h3 className="text-xl font-semibold mb-4 text-[#6AF0FF]">نصائح للمشاركة</h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start gap-3">
                  <Icons.Lightbulb className="w-5 h-5 text-[#F35CFF] mt-0.5" />
                  <span>أضف تعليقك الشخصي على النتيجة لجعلها أكثر تميزًا</span>
                </li>
                <li className="flex items-start gap-3">
                  <Icons.Users className="w-5 h-5 text-[#FC40B1] mt-0.5" />
                  <span>شارك مع أصدقائك المهتمين بالتنمية الذاتية</span>
                </li>
                <li className="flex items-start gap-3">
                  <Icons.Hash className="w-5 h-5 text-[#6AF0FF] mt-0.5" />
                  <span>استخدم هاشتاغات مثل #تحليل_الشخصية #الذكاء_الاصطناعي</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 flex gap-4">
              <Link
                to="/dashboard"
                className="flex-1 px-6 py-3 rounded-2xl bg-white/10 border border-white/20 text-white text-center hover:bg-white/20 transition-all duration-300"
              >
                العودة للوحة النتائج
              </Link>
              <Link
                to="/profile"
                className="flex-1 px-6 py-3 rounded-2xl bg-gradient-to-r from-[#F35CFF] to-[#FC40B1] text-white text-center hover:shadow-[0_0_24px_#F35CFF60] transition-all duration-300"
              >
                عرض الملف الشخصي
              </Link>
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
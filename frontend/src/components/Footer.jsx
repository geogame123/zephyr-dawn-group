import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

function Footer() {
  const socialLinks = [
    { name: 'Instagram', icon: 'Instagram', href: '#' },
    { name: 'Twitter', icon: 'Twitter', href: '#' },
    { name: 'LinkedIn', icon: 'LinkedIn', href: '#' },
    { name: 'TikTok', icon: 'Music', href: '#' },
  ];

  const footerLinks = [
    { label: 'الرئيسية', route: '/' },
    { label: 'ربط الحسابات', route: '/connect' },
    { label: 'لوحة النتائج', route: '/dashboard' },
    { label: 'الملف الشخصي', route: '/profile' },
  ];

  return (
    <footer className="bg-[#0C1121] text-white font-['Outfit'] py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <Link to="/" className="text-3xl font-bold tracking-tight bg-gradient-to-r from-[#F35CFF] to-[#6AF0FF] bg-clip-text text-transparent mb-4 block">
              persona-insights-velocity
            </Link>
            <p className="text-gray-300 max-w-md leading-relaxed">
              تطبيق عصري لتحليل الشخصية باعتماد الذكاء الاصطناعي على بيانات وتفاعلات المستخدم في منصات السوشيال ميديا، بهدف تقديم توصيات وقراءة معمّقة تدعم فهم الذات وتطويرها.
            </p>
            <div className="flex gap-4 mt-6">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="w-12 h-12 rounded-2xl bg-white/5 backdrop-blur border border-white/10 flex items-center justify-center hover:bg-gradient-to-br hover:from-[#F35CFF] hover:to-[#6AF0FF] hover:text-white transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(243,92,255,0.5)]"
                >
                  <Icon name={link.icon} className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#6AF0FF]">روابط سريعة</h3>
            <nav className="space-y-3">
              {footerLinks.map((link) => (
                <Link
                  key={link.route}
                  to={link.route}
                  className="block text-gray-300 hover:text-[#F35CFF] transition-colors duration-300 hover:translate-x-1 transform"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#FC40B1]">تواصل معنا</h3>
            <div className="space-y-3">
              <a href="mailto:hello@personavelocity.ai" className="flex items-center gap-3 text-gray-300 hover:text-[#6AF0FF] transition-colors duration-300">
                <Icon name="Mail" className="w-5 h-5" />
                <span>hello@personavelocity.ai</span>
              </a>
              <a href="tel:+966500000000" className="flex items-center gap-3 text-gray-300 hover:text-[#6AF0FF] transition-colors duration-300">
                <Icon name="Phone" className="w-5 h-5" />
                <span>+966 50 000 0000</span>
              </a>
              <div className="flex items-center gap-3 text-gray-300">
                <Icon name="MapPin" className="w-5 h-5" />
                <span>الرياض، المملكة العربية السعودية</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            © 2024 persona-insights-velocity. جميع الحقوق محفوظة.
          </p>
          <div className="flex gap-6 text-sm">
            <Link to="/privacy" className="text-gray-400 hover:text-[#F35CFF] transition-colors duration-300">
              سياسة الخصوصية
            </Link>
            <Link to="/terms" className="text-gray-400 hover:text-[#F35CFF] transition-colors duration-300">
              الشروط والأحكام
            </Link>
          </div>
        </div>

        <div className="absolute left-0 right-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#F35CFF] via-[#6AF0FF] via-[#FC40B1] to-transparent opacity-30" />
      </div>
    </footer>
  );
}

export default Footer;
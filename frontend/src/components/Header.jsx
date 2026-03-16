import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function Header({ currentUser, onLogout }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'الرئيسية', to: '/' },
    { label: 'ربط الحسابات', to: '/connect' },
    { label: 'لوحة النتائج', to: '/dashboard' },
    { label: 'الملف الشخصي', to: '/profile' }
  ];

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="sticky top-0 z-50 font-['Outfit']"
    >
      <div className="absolute inset-0 bg-[#0C1121]/60 backdrop-blur-xl border-b border-white/10 shadow-[0_0_40px_0_#6AF0FF20]" />
      <div className="relative container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-20">
          <Link
            to="/"
            className="text-2xl font-bold tracking-tight text-white group"
          >
            <span className="relative">
              persona-insights-velocity
              <span className="absolute left-0 bottom-0 w-full h-0.5 bg-gradient-to-r from-[#F35CFF] to-[#6AF0FF] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `text-sm font-medium transition-all duration-300 relative ${
                    isActive
                      ? 'text-white'
                      : 'text-gray-300 hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="activeTab"
                        className="absolute -bottom-2 left-0 right-0 h-0.5 bg-gradient-to-r from-[#F35CFF] to-[#6AF0FF]"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            {currentUser ? (
              <div className="flex items-center gap-3">
                <img
                  src={currentUser.avatar || 'https://placehold.co/150x150/e2e8f0/64748b?text=User'}
                  alt={currentUser.name}
                  className="w-10 h-10 rounded-2xl object-cover border-2 border-white/20"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://placehold.co/150x150/e2e8f0/64748b?text=User';
                  }}
                />
                <button
                  onClick={onLogout}
                  className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-[#FC40B1] to-[#F35CFF] rounded-2xl shadow-[0_0_20px_0_#F35CFF50] hover:shadow-[0_0_30px_0_#F35CFF80] active:scale-95 transition-all duration-300"
                >
                  تسجيل الخروج
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="px-5 py-2 text-sm font-medium text-white bg-gradient-to-r from-[#6AF0FF] to-[#5E6AD2] rounded-2xl shadow-[0_0_20px_0_#6AF0FF50] hover:shadow-[0_0_30px_0_#6AF0FF80] active:scale-95 transition-all duration-300"
              >
                تسجيل الدخول
              </Link>
            )}

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-2xl text-white hover:bg-white/10 transition-colors duration-300"
              aria-label="Toggle menu"
            >
              <Icon name={mobileOpen ? 'X' : 'Menu'} className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden border-t border-white/10"
          >
            <nav className="container mx-auto px-4 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-2xl text-base font-medium transition-all duration-300 ${
                      isActive
                        ? 'bg-white/10 text-white'
                        : 'text-gray-300 hover:bg-white/5 hover:text-white'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              {!currentUser && (
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="mt-2 px-4 py-3 text-center text-base font-medium text-white bg-gradient-to-r from-[#6AF0FF] to-[#5E6AD2] rounded-2xl shadow-[0_0_20px_0_#6AF0FF50] hover:shadow-[0_0_30px_0_#6AF0FF80] active:scale-95 transition-all duration-300"
                >
                  تسجيل الدخول
                </Link>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
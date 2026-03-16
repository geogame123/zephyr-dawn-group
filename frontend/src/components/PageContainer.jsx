import React from 'react';

export default function PageContainer({ children }) {
  return (
    <div className="min-h-screen bg-[#0C1121] font-['Outfit'] text-white">
      <div className="container mx-auto px-4 md:px-6 max-w-[1440px]">
        <div className="py-10 md:py-20">
          <div className="backdrop-blur-xl bg-white/5 rounded-2xl shadow-[0_0_40px_0_rgba(109,240,255,0.25),0_0_80px_0_rgba(243,92,255,0.15)] border border-white/10 overflow-hidden">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
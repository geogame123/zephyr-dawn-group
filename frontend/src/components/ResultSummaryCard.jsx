import React from 'react';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function ResultSummaryCard({ personalityType, interests, strengths, weaknesses, recommendations }) {
  return (
    <div className="font-['Outfit'] bg-[#0C1121]/40 backdrop-blur-2xl border border-white/10 rounded-2xl p-6 md:p-8 shadow-[0_0_24px_0_#F35CFF40,0_0_48px_0_#6AF0FF20] text-white max-w-3xl mx-auto">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#F35CFF] to-[#6AF0FF] flex items-center justify-center shadow-[0_0_12px_0_#F35CFF60]">
          <Icon name="Sparkles" className="w-7 h-7 text-[#0C1121]" />
        </div>
        <div>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">ملخص تحليل الشخصية</h2>
          <p className="text-sm text-gray-300">نتائج الذكاء الاصطناعي بناءً على تفاعلاتك</p>
        </div>
      </div>

      <div className="grid gap-6">
        <div className="bg-white/5 rounded-2xl p-5 border border-white/10">
          <div className="flex items-center gap-3 mb-3">
            <Icon name="UserCircle" className="w-5 h-5 text-[#F35CFF]" />
            <h3 className="text-lg font-semibold">النوع الشخصي</h3>
          </div>
          <p className="text-xl font-bold text-[#6AF0FF]">{personalityType}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white/5 rounded-2xl p-5 border border-white/10">
            <div className="flex items-center gap-3 mb-3">
              <Icon name="Heart" className="w-5 h-5 text-[#FC40B1]" />
              <h3 className="text-lg font-semibold">الاهتمامات</h3>
            </div>
            <ul className="space-y-2">
              {interests?.map((item, idx) => (
                <li key={idx} className="flex items-center gap-2 text-sm text-gray-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FC40B1]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white/5 rounded-2xl p-5 border border-white/10">
            <div className="flex items-center gap-3 mb-3">
              <Icon name="Zap" className="w-5 h-5 text-[#F35CFF]" />
              <h3 className="text-lg font-semibold">نقاط القوة</h3>
            </div>
            <ul className="space-y-2">
              {strengths?.map((item, idx) => (
                <li key={idx} className="flex items-center gap-2 text-sm text-gray-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F35CFF]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-white/5 rounded-2xl p-5 border border-white/10">
          <div className="flex items-center gap-3 mb-3">
            <Icon name="AlertTriangle" className="w-5 h-5 text-yellow-400" />
            <h3 className="text-lg font-semibold">نقاط التحسين</h3>
          </div>
          <ul className="space-y-2">
            {weaknesses?.map((item, idx) => (
              <li key={idx} className="flex items-center gap-2 text-sm text-gray-200">
                <span className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-gradient-to-br from-[#6AF0FF]/10 to-[#F35CFF]/10 rounded-2xl p-5 border border-white/10">
          <div className="flex items-center gap-3 mb-3">
            <Icon name="Lightbulb" className="w-5 h-5 text-[#6AF0FF]" />
            <h3 className="text-lg font-semibold">التوصيات</h3>
          </div>
          <ul className="space-y-3">
            {recommendations?.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm text-gray-200">
                <span className="mt-1 w-1.5 h-1.5 rounded-full bg-[#6AF0FF] flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-8 flex justify-center">
        <button className="px-6 py-3 rounded-2xl bg-gradient-to-r from-[#F35CFF] to-[#6AF0FF] text-[#0C1121] font-semibold shadow-[0_0_16px_0_#F35CFF60] hover:shadow-[0_0_24px_0_#6AF0FF80] transition-all duration-300 active:scale-95">
          ابدأ رحلة التطوير
        </button>
      </div>
    </div>
  );
}

import React from 'react';
import { Award, Star, TrendingUp, CheckCircle, Lock, Zap, ShieldCheck, ChevronRight, Users, Coffee, Briefcase, Utensils, Shield, Map, Camera } from 'lucide-react';
import { UserMastery, MasterLevel } from '../types';

export const MasteryLevelingView: React.FC = () => {
  const mastery: UserMastery = {
    level: 'ROOKIE',
    trustScore: 72,
    socialCount: 8,
    proCount: 0,
    isProEligible: false,
    pointsToNextLevel: 28,
    badges: ['FOODIE_LEVEL_1', 'FAST_RESPONDER']
  };

  const badgeConfig = [
    { id: 'FOODIE_LEVEL_1', title: 'Food Guru', icon: <Utensils size={18}/>, color: 'text-orange-400', desc: '맛집 인사이트 5회 이상 공유' },
    { id: 'FAST_RESPONDER', title: 'Flash Master', icon: <Zap size={18}/>, color: 'text-yellow-400', desc: '평균 응답 속도 10분 이내' },
    { id: 'SAFETY_GUARD', title: 'Guardian', icon: <Shield size={18}/>, color: 'text-red-400', desc: '치안 정보 10회 이상 공유' },
    { id: 'EXPLORER', title: 'City Scout', icon: <Map size={18}/>, color: 'text-emerald-400', desc: '히든 스팟 3개 지역 발굴' },
  ];

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4">
      {/* Mastery Status Header */}
      <div className="bg-slate-900 rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 blur-[100px] -mr-48 -mt-48"></div>
        <div className="relative z-10 flex flex-col lg:flex-row gap-10 items-center">
          <div className="relative">
            <div className="w-36 h-36 rounded-[3rem] bg-indigo-600 flex items-center justify-center text-5xl shadow-2xl border-4 border-white/10">
              🥇
            </div>
            <div className="absolute -bottom-2 -right-2 bg-emerald-500 text-white p-2 rounded-2xl border-4 border-[#0F1115]">
              <ShieldCheck size={20} />
            </div>
          </div>
          
          <div className="flex-1 text-center lg:text-left space-y-6">
            <div>
              <h2 className="text-4xl font-black italic tracking-tighter uppercase">{mastery.level} MASTER</h2>
              <p className="text-indigo-200 mt-2 font-medium opacity-70">현재 상위 12%의 활성 마스터입니다.</p>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
               <StatCard label="Trust Score" value={`${mastery.trustScore}%`} />
               <StatCard label="Insights" value={mastery.socialCount.toString()} />
               <StatCard label="Missions" value={mastery.proCount.toString()} />
               <StatCard label="Rank" value="Bronze" />
            </div>
          </div>
        </div>
      </div>

      {/* Badges Collection */}
      <div className="space-y-6">
        <h4 className="font-black text-xs text-slate-500 uppercase tracking-[0.2em] italic px-2">Master Achievement Badges</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {badgeConfig.map((badge) => {
            const hasBadge = mastery.badges.includes(badge.id);
            return (
              <div key={badge.id} className={`p-6 rounded-[2.5rem] border transition-all flex flex-col items-center text-center ${
                hasBadge ? 'bg-[#16191F] border-indigo-500/20 shadow-xl' : 'bg-white/5 border-white/5 opacity-40 grayscale'
              }`}>
                <div className={`w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-4 ${hasBadge ? badge.color : 'text-slate-600'}`}>
                  {badge.icon}
                </div>
                <h5 className="font-black text-sm text-white mb-1 uppercase tracking-widest italic">{badge.title}</h5>
                <p className="text-[10px] text-slate-500 font-medium leading-relaxed">{badge.desc}</p>
                {hasBadge && <div className="mt-4 px-3 py-1 bg-emerald-500/10 text-emerald-500 rounded-full text-[8px] font-black">UNLOCKED</div>}
              </div>
            );
          })}
        </div>
      </div>

      {/* Mastery Philosophy Card */}
      <div className="bg-indigo-600 rounded-[3rem] p-10 text-white shadow-2xl flex flex-col md:flex-row items-center gap-10">
        <div className="w-20 h-20 bg-white/20 rounded-[2rem] flex items-center justify-center shrink-0">
          <Star size={40} className="fill-white" />
        </div>
        <div className="space-y-3">
          <h4 className="text-2xl font-black italic uppercase tracking-tighter">Why do we use Badges?</h4>
          <p className="text-indigo-100/80 text-sm leading-relaxed font-medium">
            단순히 돈을 버는 마스터가 아닌, **신뢰할 수 있는 이웃**을 찾기 위함입니다. 
            다양한 인사이트를 공유하여 얻은 배지는 당신의 '신뢰 점수'를 높여주며, 더 높은 수익의 Pro 미션을 수주할 수 있는 강력한 무기가 됩니다.
          </p>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ label, value }: { label: string, value: string }) => (
  <div className="bg-white/5 p-4 rounded-3xl border border-white/10 backdrop-blur-md">
    <div className="text-[10px] font-bold text-indigo-400 uppercase mb-1">{label}</div>
    <div className="text-xl font-black text-white">{value}</div>
  </div>
);

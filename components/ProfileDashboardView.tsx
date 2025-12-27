
import React from 'react';
import { 
  Wallet, BarChart3, Award, Settings, LogOut, 
  ChevronRight, ShieldCheck, Star, Zap, History,
  Landmark, TrendingUp, Users, Heart, Shield,
  Database, Cloud, HardDrive, Info, Globe, Lock
} from 'lucide-react';
import { WalletView } from './WalletView';
import { MasteryLevelingView } from './MasteryLevelingView';
import { DataService } from '../services/dataService';

interface Props {
  user: any;
  onLogout: () => void;
}

export const ProfileDashboardView: React.FC<Props> = ({ user, onLogout }) => {
  const [activeMenu, setActiveMenu] = React.useState<'main' | 'wallet' | 'stats' | 'system'>('main');

  if (activeMenu === 'wallet') return (
    <div className="space-y-6">
      <button onClick={() => setActiveMenu('main')} className="flex items-center gap-2 text-xs font-black text-slate-500 uppercase tracking-widest mb-4 hover:text-white">
        <ChevronRight size={14} className="rotate-180" /> 프로필로 돌아가기
      </button>
      <WalletView />
    </div>
  );

  if (activeMenu === 'stats') return (
    <div className="space-y-6">
      <button onClick={() => setActiveMenu('main')} className="flex items-center gap-2 text-xs font-black text-slate-500 uppercase tracking-widest mb-4 hover:text-white">
        <ChevronRight size={14} className="rotate-180" /> 프로필로 돌아가기
      </button>
      <MasteryLevelingView />
    </div>
  );

  if (activeMenu === 'system') return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
      <button onClick={() => setActiveMenu('main')} className="flex items-center gap-2 text-xs font-black text-slate-500 uppercase tracking-widest mb-4 hover:text-white">
        <ChevronRight size={14} className="rotate-180" /> 프로필로 돌아가기
      </button>
      
      <div className="bg-[#16191F] p-10 rounded-[3rem] border border-white/5 shadow-2xl space-y-8">
        <div className="flex items-center gap-4">
           <div className="p-3 bg-indigo-600 rounded-2xl text-white"><Settings size={24}/></div>
           <h3 className="text-2xl font-black text-white italic uppercase tracking-tighter">계정 보안 및 환경 설정</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           <div className="p-8 bg-emerald-500/5 border border-emerald-500/20 rounded-[2.5rem]">
              <div className="flex items-center gap-3 mb-4 text-emerald-500">
                <ShieldCheck />
                <span className="text-sm font-black uppercase tracking-widest">실시간 동기화 상태</span>
              </div>
              <div className="text-2xl font-black text-white mb-2">정상 작동 중</div>
              <p className="text-[10px] text-slate-500 leading-relaxed">
                현재 모든 미션 데이터와 활동 내역이 글로벌 클라우드 서버에 안전하게 보관되고 있습니다. 
                어디서 접속하든 최신 정보를 확인하실 수 있습니다.
              </p>
           </div>

           <div className="p-8 bg-white/5 rounded-[2.5rem] border border-white/5">
              <div className="flex items-center gap-3 mb-4 text-indigo-400">
                <Lock size={20} />
                <span className="text-sm font-black uppercase tracking-widest">개인정보 보호</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                당신의 활동 데이터는 암호화되어 관리됩니다. 마케팅 자동화 기능 사용 시에도 
                본인이 승인한 정보만 외부에 노출됩니다.
              </p>
           </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
      <div className="bg-[#16191F] p-10 rounded-[4rem] border border-white/5 shadow-2xl relative overflow-hidden flex flex-col items-center text-center">
         <div className="absolute top-0 right-0 p-10 opacity-[0.03]"><div className="w-52 h-52 bg-white rounded-full"></div></div>
         <div className="relative">
            <div className="w-32 h-32 rounded-[3rem] border-4 border-indigo-600 p-1.5 shadow-2xl shadow-indigo-600/20 mb-6">
               <img src={user?.photoURL} className="w-full h-full object-cover rounded-[2.2rem]" alt="Profile" />
            </div>
            <div className="absolute -bottom-2 -right-2 bg-emerald-500 text-white p-2 rounded-2xl border-4 border-[#16191F]">
               <ShieldCheck size={20} />
            </div>
         </div>
         <h2 className="text-3xl font-black text-white italic uppercase tracking-tighter">{user?.displayName}</h2>
         <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.3em] mt-2 mb-8">{user?.role} MASTER LEVEL 1</p>
         
         <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
            <div className="bg-white/5 p-4 rounded-3xl border border-white/5">
               <div className="text-[9px] font-black text-slate-600 uppercase mb-1">총 기여 인사이트</div>
               <div className="text-xl font-black text-white italic">42</div>
            </div>
            <div className="bg-white/5 p-4 rounded-3xl border border-white/5">
               <div className="text-[9px] font-black text-slate-600 uppercase mb-1">로컬 신뢰도</div>
               <div className="text-xl font-black text-emerald-500 italic">98%</div>
            </div>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         <button onClick={() => setActiveMenu('wallet')} className="bg-[#16191F] p-8 rounded-[3rem] border border-white/5 text-left group hover:border-indigo-500 transition-all relative overflow-hidden shadow-xl">
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-125 transition-transform"><Wallet size={100} /></div>
            <div className="flex items-center gap-3 mb-6">
               <div className="p-3 bg-indigo-600/10 text-indigo-400 rounded-2xl"><Wallet size={24}/></div>
               <h4 className="text-lg font-black text-white uppercase italic tracking-tighter">나의 수익 지갑</h4>
            </div>
            <div className="flex items-end justify-between">
               <div>
                  <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">출금 가능 잔액</div>
                  <div className="text-3xl font-black text-white italic">$1,242.00</div>
               </div>
               <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-slate-500 group-hover:text-white"><ChevronRight /></div>
            </div>
         </button>

         <button onClick={() => setActiveMenu('stats')} className="bg-[#16191F] p-8 rounded-[3rem] border border-white/5 text-left group hover:border-emerald-500 transition-all relative overflow-hidden shadow-xl">
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-125 transition-transform"><TrendingUp size={100} /></div>
            <div className="flex items-center gap-3 mb-6">
               <div className="p-3 bg-emerald-600/10 text-emerald-400 rounded-2xl"><BarChart3 size={24}/></div>
               <h4 className="text-lg font-black text-white uppercase italic tracking-tighter">활동 마스터리</h4>
            </div>
            <div className="flex items-end justify-between">
               <div>
                  <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">성장 프로세스</div>
                  <div className="text-3xl font-black text-emerald-500 italic">LEVEL 1</div>
               </div>
               <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-slate-500 group-hover:text-white"><ChevronRight /></div>
            </div>
         </button>
      </div>

      <div className="bg-[#16191F] rounded-[3rem] border border-white/5 overflow-hidden">
         <button onClick={() => setActiveMenu('system')} className="w-full flex items-center justify-between p-8 border-b border-white/5 hover:bg-white/5 transition-all group">
            <div className="flex items-center gap-4">
               <div className="text-slate-600 group-hover:text-indigo-400"><Settings size={18} /></div>
               <span className="text-sm font-black text-slate-400 group-hover:text-white uppercase tracking-widest italic">계정 및 보안 설정</span>
            </div>
            <ChevronRight className="text-slate-700" size={18} />
         </button>
         <button className="w-full flex items-center justify-between p-8 border-b border-white/5 hover:bg-white/5 transition-all group">
            <div className="flex items-center gap-4">
               <div className="text-slate-600 group-hover:text-indigo-400"><History size={18} /></div>
               <span className="text-sm font-black text-slate-400 group-hover:text-white uppercase tracking-widest italic">나의 활동 아카이브</span>
            </div>
            <ChevronRight className="text-slate-700" size={18} />
         </button>
         <button onClick={onLogout} className="w-full flex items-center justify-between p-8 hover:bg-red-500/5 transition-all group">
            <div className="flex items-center gap-4">
               <div className="text-slate-600 group-hover:text-red-500"><LogOut size={18} /></div>
               <span className="text-sm font-black text-slate-400 group-hover:text-red-500 uppercase tracking-widest italic">서비스 종료 (로그아웃)</span>
            </div>
            <ChevronRight className="text-slate-700" size={18} />
         </button>
      </div>
    </div>
  );
};

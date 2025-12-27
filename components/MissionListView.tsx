
import React, { useState, useEffect } from 'react';
import { Rocket, Zap, Clock, MapPin, ChevronRight, ShieldCheck, Activity, Loader2, CheckCircle2 } from 'lucide-react';
import { DataService } from '../services/dataService';

interface Mission {
  id: string;
  title: string;
  reward: number;
  location: string;
  time: string;
  type: 'PRO' | 'SOCIAL';
  applicants: number;
  status?: 'OPEN' | 'ACCEPTED' | 'COMPLETED';
}

interface Props {
  onInteractionRequired?: () => void;
}

export const MissionListView: React.FC<Props> = ({ onInteractionRequired }) => {
  const [filter, setFilter] = useState('ALL');
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [missions, setMissions] = useState<Mission[]>([]);
  const [isInitialLoading, setIsInitialLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = DataService.subscribeMissions((updatedMissions) => {
      setMissions(updatedMissions);
      setIsInitialLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleAccept = async (id: string) => {
    if (onInteractionRequired) {
      onInteractionRequired();
      return;
    }
    
    setLoadingId(id);
    try {
      await DataService.updateMissionStatus(id, 'ACCEPTED');
    } catch (e) {
      alert("미션 수락 중 오류가 발생했습니다.");
    } finally {
      setLoadingId(null);
    }
  };

  const filteredMissions = missions.filter(m => 
    filter === 'ALL' ? true : m.type === filter
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
      {/* Search Header */}
      <div className="bg-[#16191F] p-8 rounded-[3rem] border border-white/5 shadow-2xl flex flex-col md:flex-row justify-between items-center gap-6">
         <div className="flex-1 w-full">
            <h3 className="text-xl font-black italic text-white uppercase tracking-tighter mb-4 flex items-center gap-2">
              <Rocket size={20} className="text-indigo-500" /> Live Mission Portal
            </h3>
            <div className="relative">
               <input type="text" placeholder="내 주변 미션 검색..." className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-6 pr-6 font-bold text-white outline-none focus:ring-4 focus:ring-indigo-500/10" />
            </div>
         </div>
         <div className="flex gap-2 p-1.5 bg-white/5 rounded-2xl border border-white/5">
            <button className={`px-6 py-2 rounded-xl text-[10px] font-black tracking-widest transition-all ${filter === 'ALL' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`} onClick={() => setFilter('ALL')}>ALL</button>
            <button className={`px-6 py-2 rounded-xl text-[10px] font-black tracking-widest transition-all ${filter === 'PRO' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`} onClick={() => setFilter('PRO')}>PRO</button>
            <button className={`px-6 py-2 rounded-xl text-[10px] font-black tracking-widest transition-all ${filter === 'SOCIAL' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`} onClick={() => setFilter('SOCIAL')}>SOCIAL</button>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-20 min-h-[400px]">
        {isInitialLoading ? (
          <div className="col-span-full py-20 flex flex-col items-center justify-center text-indigo-400 gap-4">
             <Loader2 className="animate-spin" size={48} />
             <p className="text-xs font-black uppercase tracking-widest">Connecting to Firestore Cloud...</p>
          </div>
        ) : filteredMissions.length > 0 ? filteredMissions.map(mission => (
          <div key={mission.id} className={`bg-[#16191F] p-8 rounded-[3rem] border transition-all duration-500 ${mission.status === 'ACCEPTED' ? 'border-emerald-500/50 shadow-emerald-500/10 scale-[0.98]' : 'border-white/5 shadow-lg hover:border-indigo-500 active:scale-95'}`}>
            <div className="flex justify-between items-start mb-6">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${mission.status === 'ACCEPTED' ? 'bg-emerald-500 text-white' : mission.type === 'PRO' ? 'bg-slate-800 text-yellow-400 shadow-xl' : 'bg-indigo-600/10 text-indigo-400'}`}>
                {mission.status === 'ACCEPTED' ? <CheckCircle2 size={24} /> : mission.type === 'PRO' ? <Zap size={24} fill="currentColor" /> : <Activity size={24} />}
              </div>
              <div className="text-right">
                <div className="text-3xl font-black text-white italic group-hover:text-indigo-400 transition-colors">${mission.reward}</div>
                <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{mission.type} BOUNTY</div>
              </div>
            </div>
            <div className="space-y-3 mb-8">
               <div className="flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase">
                  <Clock size={12}/> {mission.time} <span className="opacity-30">|</span> <MapPin size={12}/> {mission.location}
               </div>
               <h4 className="text-lg font-black text-white italic leading-tight">{mission.title}</h4>
            </div>
            
            <button 
              onClick={() => mission.status !== 'ACCEPTED' && handleAccept(mission.id)}
              disabled={loadingId === mission.id || mission.status === 'ACCEPTED'}
              className={`w-full py-4 rounded-2xl text-[10px] font-black flex items-center justify-center gap-2 uppercase tracking-widest transition-all ${
                mission.status === 'ACCEPTED' 
                ? 'bg-emerald-600/20 text-emerald-500 border border-emerald-500/20 cursor-default' 
                : 'bg-white/5 text-slate-500 border border-white/10 hover:bg-indigo-600 hover:text-white hover:border-transparent'
              } disabled:opacity-80`}
            >
              {loadingId === mission.id ? <Loader2 className="animate-spin" size={16} /> : mission.status === 'ACCEPTED' ? 'Accepted - In Progress' : <><Rocket size={16} /> Accept Mission</>}
            </button>
          </div>
        )) : (
          <div className="col-span-full py-20 text-center text-slate-600 italic">
             등록된 실시간 미션이 없습니다.
          </div>
        )}
      </div>
    </div>
  );
};

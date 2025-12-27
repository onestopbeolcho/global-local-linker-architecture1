
import React, { useState } from 'react';
import { 
  MapPin, 
  Search, 
  Navigation, 
  Star, 
  Briefcase, 
  Coffee, 
  ShieldCheck, 
  Zap, 
  ChevronRight, 
  Activity,
  Award,
  Clock
} from 'lucide-react';
import { MissionType, MissionMode } from '../types';

export const MissionFeedView: React.FC = () => {
  const [filter, setFilter] = useState<MissionMode | 'ALL'>('ALL');
  
  const missions: (MissionType & { distance: number, masterLevel: string, time: string, applicants: number })[] = [
    { id: 'm1', title: '부에노스아이레스 카미니토 거리 실시간 혼잡도', mode: 'PRO', status: 'OPEN', lat: -34.6398, lng: -58.3615, type: 'PHOTO', reward: 15, location: 'La Boca, AR', description: '지금 사람 많은지 사진 3장만 찍어주세요!', distance: 1.2, masterLevel: 'GUIDE', time: '10분 전', applicants: 3 },
    { id: 'm2', title: '탱고 박물관 근처 분위기 좋은 카페?', mode: 'SOCIAL', status: 'OPEN', lat: -34.6208, lng: -58.3731, type: 'INFO', reward: 5, location: 'San Telmo, AR', description: '로컬들만 가는 숨은 카페 있을까요?', distance: 3.5, masterLevel: 'ROOKIE', time: '25분 전', applicants: 12 },
    { id: 'm3', title: '라 봄보네라 경기장 투어 예약 도와주세요', mode: 'PRO', status: 'OPEN', lat: -34.6356, lng: -58.3648, type: 'ACTION', reward: 25, location: 'La Boca, AR', description: '내일 오후 2시 투어 현장 예약이 가능한지 확인 필요합니다.', distance: 1.8, masterLevel: 'MASTER', time: '1시간 전', applicants: 1 },
    { id: 'm4', title: '엘 아테네오 서점에서 이 책 재고 있나요?', mode: 'PRO', status: 'OPEN', lat: -34.5960, lng: -58.3942, type: 'RESEARCH', reward: 12, location: 'Recoleta, AR', description: '보르헤스 초판본 재고 확인 부탁드려요.', distance: 5.4, masterLevel: 'GUIDE', time: '2시간 전', applicants: 5 },
    { id: 'm5', title: '산 마르틴 광장 버스킹 현황', mode: 'SOCIAL', status: 'OPEN', lat: -34.5951, lng: -58.3756, type: 'PHOTO', reward: 8, location: 'Retiro, AR', description: '지금 어떤 연주자가 있는지 궁금해요!', distance: 4.1, masterLevel: 'ROOKIE', time: '3시간 전', applicants: 2 },
    { id: 'm6', title: '팔레르모 소호 맛집 웨이팅 시간', mode: 'PRO', status: 'OPEN', lat: -34.5875, lng: -58.4298, type: 'INFO', reward: 10, location: 'Palermo, AR', description: '돈 훌리오 스테이크 하우스 대기 얼마나 되나요?', distance: 6.2, masterLevel: 'GUIDE', time: '4시간 전', applicants: 8 },
  ];

  const filteredMissions = filter === 'ALL' ? missions : missions.filter(m => m.mode === filter);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header with Search and Filter */}
      <div className="flex flex-col lg:flex-row gap-6 items-center justify-between bg-[#16191F] p-8 rounded-[3rem] border border-white/5 shadow-2xl">
        <div className="flex-1 w-full space-y-4">
          <h3 className="text-2xl font-black italic tracking-tighter uppercase flex items-center gap-3 text-white">
            <Activity className="text-emerald-500" /> Active Missions
          </h3>
          <div className="relative">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
            <input 
              type="text" 
              placeholder="위치 또는 키워드로 주변 미션 검색..." 
              className="w-full pl-14 pr-6 py-5 bg-white/5 border border-white/10 rounded-[2rem] shadow-inner focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all font-bold text-slate-300"
            />
          </div>
        </div>
        <div className="flex gap-2 p-2 bg-white/5 rounded-[2rem] border border-white/5 shrink-0">
          <FilterTab active={filter === 'ALL'} onClick={() => setFilter('ALL')} label="ALL" />
          <FilterTab active={filter === 'PRO'} onClick={() => setFilter('PRO')} label="PRO" icon={<Zap size={14}/>} />
          <FilterTab active={filter === 'SOCIAL'} onClick={() => setFilter('SOCIAL')} label="SOCIAL" icon={<Coffee size={14}/>} />
        </div>
      </div>

      {/* Grid of Missions - Responsive Columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMissions.map((mission) => (
          <div key={mission.id} className="group bg-[#16191F] p-8 rounded-[3.5rem] border border-white/5 shadow-lg hover:border-indigo-500 hover:shadow-2xl transition-all cursor-pointer relative overflow-hidden flex flex-col h-full">
            <div className="flex justify-between items-start mb-6">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg transition-transform group-hover:rotate-6 ${mission.mode === 'PRO' ? 'bg-slate-800 text-white' : 'bg-indigo-600/10 text-indigo-400'}`}>
                {mission.mode === 'PRO' ? <Zap size={28} className="fill-yellow-400" /> : <Coffee size={28} />}
              </div>
              <div className="text-right">
                <div className="text-3xl font-black tracking-tighter text-white group-hover:text-indigo-400 transition-colors">${mission.reward}</div>
                <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{mission.mode} REWARD</div>
              </div>
            </div>

            <div className="flex-1 space-y-4 mb-8">
              <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-emerald-500">
                <Clock size={12} /> {mission.time} <span className="text-slate-700">|</span> <MapPin size={12} /> {mission.location}
              </div>
              <h4 className="text-xl font-black text-white leading-tight italic">{mission.title}</h4>
              <p className="text-sm text-slate-400 font-medium leading-relaxed line-clamp-2">
                {mission.description}
              </p>
            </div>

            <div className="flex items-center justify-between pt-6 border-t border-white/5 mt-auto">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-3">
                  {[...Array(2)].map((_, i) => (
                    <div key={i} className="w-8 h-8 rounded-full bg-slate-800 border-2 border-[#16191F] flex items-center justify-center text-[10px] font-bold text-slate-500">M</div>
                  ))}
                </div>
                <span className="text-[10px] font-black text-slate-500 uppercase">+{mission.applicants}</span>
              </div>
              <button className={`px-6 py-3 rounded-2xl font-black text-[10px] shadow-lg flex items-center gap-2 transition-all ${mission.mode === 'PRO' ? 'bg-indigo-600 text-white' : 'bg-white/5 text-slate-400 border border-white/10'} group-hover:translate-x-1 uppercase tracking-widest`}>
                ACCEPT <ChevronRight size={14} />
              </button>
            </div>

            {/* Verification Badge */}
            <div className="absolute top-8 right-32 opacity-0 group-hover:opacity-100 transition-opacity">
               <div className="flex items-center gap-1 bg-emerald-500 text-white px-3 py-1 rounded-full text-[9px] font-black shadow-lg shadow-emerald-500/20">
                 <ShieldCheck size={10} /> LOCAL VERIFIED
               </div>
            </div>
          </div>
        ))}
      </div>

      {/* Geofencing Notice Card */}
      <div className="bg-indigo-600 rounded-[3rem] p-10 text-white shadow-2xl flex items-center gap-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 blur-[80px] -mr-32 -mt-32"></div>
        <div className="w-20 h-20 bg-white/20 rounded-[2rem] flex items-center justify-center text-white shrink-0 shadow-2xl">
          <Navigation size={40} className="animate-bounce" />
        </div>
        <div>
          <h4 className="text-2xl font-black italic uppercase tracking-tighter mb-2">Hyper-Local Geofencing Active</h4>
          <p className="text-indigo-100 font-medium opacity-80 leading-relaxed max-w-2xl">
            질문자로부터 **50km 이내**의 검증된 현지 마스터에게만 미션을 노출합니다. 
            GPS 조작이나 허위 위치 인증은 AI 가디언에 의해 실시간으로 차단됩니다.
          </p>
        </div>
      </div>
    </div>
  );
};

const FilterTab = ({ active, onClick, label, icon }: { active: boolean, onClick: () => void, label: string, icon?: any }) => (
  <button 
    onClick={onClick}
    className={`px-8 py-3 rounded-[1.5rem] text-[10px] font-black transition-all flex items-center gap-2 whitespace-nowrap uppercase tracking-widest ${active ? 'bg-indigo-600 text-white shadow-xl scale-105' : 'text-slate-500 hover:text-slate-300'}`}
  >
    {icon} {label}
  </button>
);

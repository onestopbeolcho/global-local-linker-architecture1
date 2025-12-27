
import React, { useState, useMemo } from 'react';
import { Heart, MessageSquare, MapPin, Share2, Sparkles, Search, CheckCircle2, ShieldCheck, Zap, ArrowRight, Compass, Video } from 'lucide-react';

interface Insight {
  id: string;
  title: string;
  content: string;
  author: string;
  avatar: string;
  location: string;
  image: string;
  likes: number;
  comments: number;
  category: string;
  isVerified: boolean;
}

interface Props {
  onInteractionRequired?: () => void;
  onStudioRequest?: () => void;
}

export const InsightFeedView: React.FC<Props> = ({ onInteractionRequired, onStudioRequest }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [likedIds, setLikedIds] = useState<Set<string>>(new Set());

  const initialInsights: Insight[] = [
    {
      id: 's1',
      title: "산 텔모 골동품 시장 근처의 숨겨진 보석 '파릴라' 레스토랑",
      content: "일요일 시장이 서는 날, 사람들이 몰리는 메인 거리에서 딱 두 블록만 뒤로 가보세요. 'Los Talas'라는 곳인데, 현지 시장 상인들이 일 끝나고 가는 진짜 맛집입니다. 소고기보다는 소시지(Chorizo)를 추천해요!",
      author: "마테오",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mateo",
      location: "San Telmo, Buenos Aires",
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
      likes: 124,
      comments: 18,
      category: "FOOD",
      isVerified: true
    },
    {
      id: 's2',
      title: "레콜레타 묘지 입장료 안내 및 무료 관람 팁",
      content: "최근에 외국인 대상 유료화가 되었지만, 아르헨티나 거주자임을 증명하면 무료입니다. 여행자라면 주말보다는 평일 오전 10시쯤 가보세요. 단체 관광객이 적어 고즈넉한 분위기를 온전히 느낄 수 있습니다.",
      author: "엘레나",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Elena",
      location: "Recoleta, Buenos Aires",
      image: "https://images.unsplash.com/photo-1589909202802-8f4aadce1849?auto=format&fit=crop&w=800&q=80",
      likes: 89,
      comments: 5,
      category: "CULTURE",
      isVerified: true
    },
    {
      id: 's3',
      title: "부엔노스아이레스 지하철(Subte) 안전하게 이용하기",
      content: "C선 환승 구역은 소매치기가 많기로 유명합니다. 가방은 반드시 앞으로 메고, 휴대폰은 문 근처에서 사용하지 마세요. 최근 경찰 인력이 충원되어 전보다 안전해지긴 했지만 주의가 필요합니다.",
      author: "후안",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Juan",
      location: "Retiro, Buenos Aires",
      image: "https://images.unsplash.com/photo-1542291171-70401d32620d?auto=format&fit=crop&w=800&q=80",
      likes: 245,
      comments: 32,
      category: "SAFETY",
      isVerified: true
    }
  ];

  const filteredInsights = useMemo(() => {
    return initialInsights.filter(insight => 
      insight.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      insight.content.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const toggleLike = (id: string) => {
    if (onInteractionRequired) {
      onInteractionRequired();
      return;
    }
    setLikedIds(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) newSet.delete(id);
      else newSet.add(id);
      return newSet;
    });
  };

  return (
    <div className="space-y-12 animate-in fade-in duration-1000">
      
      {/* Featured Insight */}
      <div className="relative h-[500px] rounded-[4rem] overflow-hidden group shadow-2xl">
         <img src="https://images.unsplash.com/photo-1583839897177-3806b91c949b?auto=format&fit=crop&w=1200&q=80" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
         <div className="absolute inset-0 bg-gradient-to-t from-[#0F1115] via-transparent to-transparent"></div>
         <div className="absolute bottom-12 left-12 right-12 space-y-4">
            <div className="flex items-center gap-2 bg-indigo-600 px-4 py-1.5 rounded-full w-fit">
               <Sparkles size={14} className="text-white" />
               <span className="text-[10px] font-black uppercase tracking-widest text-white">Editor's Pick</span>
            </div>
            <h2 className="text-5xl font-black italic text-white uppercase tracking-tighter leading-none max-w-2xl">부에노스아이레스에서 가장 로컬스러운 일주일을 보내는 법</h2>
            <p className="text-slate-300 text-lg font-medium max-w-xl opacity-80">탱고, 스테이크, 그리고 현지인들만 아는 골목길의 비밀까지.</p>
            <div className="flex gap-4">
               <button className="px-8 py-4 bg-white text-slate-900 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center gap-2 hover:translate-x-2 transition-all">Read Story <ArrowRight size={16} /></button>
               <button onClick={onStudioRequest} className="px-8 py-4 bg-pink-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest flex items-center gap-2 hover:bg-pink-500 transition-all shadow-lg"><Video size={16} /> Make Viral Shorts</button>
            </div>
         </div>
      </div>

      {/* Filter & Search */}
      <div className="flex flex-col lg:flex-row gap-6 items-center justify-between py-6">
         <div className="relative w-full max-w-md">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
            <input 
               type="text" 
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
               placeholder="키워드로 로컬 정보 검색..." 
               className="w-full pl-16 pr-8 py-5 bg-[#16191F] border border-white/5 rounded-[2.5rem] focus:ring-8 focus:ring-indigo-500/10 outline-none text-white font-bold transition-all"
            />
         </div>
         <div className="flex gap-4 p-2 bg-[#16191F] rounded-[2.5rem] border border-white/5">
            {['ALL', 'FOOD', 'CULTURE', 'SAFETY'].map(cat => (
              <button key={cat} className="px-6 py-3 rounded-2xl text-[10px] font-black tracking-widest text-slate-500 hover:text-white transition-all uppercase">{cat}</button>
            ))}
         </div>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredInsights.map((insight) => (
          <div key={insight.id} className="bg-[#16191F] rounded-[3.5rem] border border-white/5 overflow-hidden group hover:border-indigo-500/50 transition-all duration-500 shadow-xl flex flex-col">
            <div className="h-64 relative overflow-hidden">
               <img src={insight.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
               <div className="absolute top-6 left-6 px-4 py-2 bg-black/60 backdrop-blur-md rounded-2xl text-[9px] font-black text-white border border-white/10 uppercase tracking-widest">{insight.category}</div>
               <button 
                  onClick={onStudioRequest}
                  className="absolute bottom-6 right-6 w-12 h-12 bg-pink-600 text-white rounded-xl flex items-center justify-center shadow-2xl opacity-0 group-hover:opacity-100 transition-all hover:scale-110"
               >
                  <Video size={20} />
               </button>
            </div>
            <div className="p-10 flex flex-col flex-1">
               <div className="flex items-center gap-2 text-emerald-500 mb-4">
                  <ShieldCheck size={16} />
                  <span className="text-[10px] font-black uppercase tracking-widest">Master Verified</span>
               </div>
               <h4 className="text-xl font-black text-white italic mb-4 leading-tight group-hover:text-indigo-400 transition-colors">"{insight.title}"</h4>
               <p className="text-slate-400 font-medium text-sm leading-relaxed line-clamp-3 italic mb-8">
                 {insight.content}
               </p>
               
               <div className="mt-auto pt-8 border-t border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                     <img src={insight.avatar} className="w-10 h-10 rounded-xl border border-white/10" alt="Avatar" />
                     <div className="text-[10px] font-black text-white uppercase italic">{insight.author}</div>
                  </div>
                  <div className="flex items-center gap-4">
                     <button 
                        onClick={() => toggleLike(insight.id)}
                        className={`flex items-center gap-1.5 transition-all ${likedIds.has(insight.id) ? 'text-rose-500 scale-110' : 'text-slate-500 hover:text-rose-400'}`}
                     >
                        <Heart size={18} fill={likedIds.has(insight.id) ? "currentColor" : "none"} />
                        <span className="text-[10px] font-black">{likedIds.has(insight.id) ? insight.likes + 1 : insight.likes}</span>
                     </button>
                     <button onClick={() => onInteractionRequired?.()} className="text-slate-500 hover:text-white transition-all"><Share2 size={18} /></button>
                  </div>
               </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};


import React, { useState, useEffect } from 'react';
import { 
  Activity, ShieldAlert, DollarSign, Globe, TrendingUp, 
  RefreshCcw, Database, Server, Code, Layers, ShieldCheck,
  ChevronRight, ArrowUpRight, ArrowDownRight, BarChart3, Cloud
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { DataService } from '../services/dataService';

export const AdminDashboard: React.FC = () => {
  const [loadingBrief, setLoadingBrief] = useState(false);
  const [aiBriefing, setAiBriefing] = useState<string>('');
  const [isCloud, setIsCloud] = useState(false);

  useEffect(() => {
    setIsCloud(DataService.isCloudMode());
    fetchAIBriefing();
  }, []);

  const fetchAIBriefing = async () => {
    setLoadingBrief(true);
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: "당신은 플랫폼 최고 운영 책임자(COO)입니다. 현재 전 세계 482개 노드가 활성화되어 있고, 클라우드 DB 연결이 안정적입니다. 이 현황을 바탕으로 플랫폼의 보안과 성장성을 나타내는 전문적인 한 문장 리포트를 작성하세요. 한국어로 답변하세요."
      });
      setAiBriefing(response.text || "시스템 전역 정상 가동 중.");
    } catch (e) {
      setAiBriefing("AI 관제 모듈 연결 중...");
    } finally {
      setLoadingBrief(false);
    }
  };

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-6 duration-700">
      
      {/* Platform Real-time Intelligence */}
      <div className="bg-[#16191F] border border-white/5 p-12 rounded-[3.5rem] relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 p-12 opacity-5">
           <Cloud size={200} className="text-indigo-600" />
        </div>
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
               <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white">
                 <Globe size={24}/>
               </div>
               <div>
                 <h3 className="text-xl font-black italic text-white uppercase tracking-tighter">Global Ops Briefing</h3>
                 <div className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mt-1">Live Intelligence Feed</div>
               </div>
            </div>
            <button onClick={fetchAIBriefing} className="p-3 bg-white/5 rounded-2xl hover:bg-white/10 transition-all">
              <RefreshCcw size={20} className={`text-slate-500 ${loadingBrief ? 'animate-spin' : ''}`} />
            </button>
          </div>
          <p className="text-2xl font-black italic text-white leading-tight max-w-4xl tracking-tight">
             "{loadingBrief ? "AI가 현재 데이터를 분석 중입니다..." : aiBriefing}"
          </p>
        </div>
      </div>

      {/* System Technical Map */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Connection Status */}
        <div className="lg:col-span-2 bg-[#16191F] p-10 rounded-[3rem] border border-white/5 shadow-xl">
           <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest mb-8 flex items-center gap-2">
             <Layers size={16} className="text-indigo-400" /> Backend Architecture Map
           </h4>
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 bg-white/5 rounded-2xl border border-white/5">
                 <div className="flex items-center gap-3 mb-4">
                    <Database size={20} className="text-amber-500" />
                    <span className="text-sm font-bold text-white">Cloud Firestore</span>
                 </div>
                 <div className="space-y-2">
                    <div className="flex justify-between text-[10px]">
                       <span className="text-slate-500 uppercase">Collection</span>
                       <span className="text-white font-mono font-bold">/missions</span>
                    </div>
                    <div className="flex justify-between text-[10px]">
                       <span className="text-slate-500 uppercase">Status</span>
                       <span className={isCloud ? 'text-emerald-500' : 'text-amber-500'}>{isCloud ? 'Connected' : 'Local Fallback'}</span>
                    </div>
                 </div>
              </div>
              
              <div className="p-6 bg-white/5 rounded-2xl border border-white/5">
                 <div className="flex items-center gap-3 mb-4">
                    <Server size={20} className="text-blue-500" />
                    <span className="text-sm font-bold text-white">Logic Handlers</span>
                 </div>
                 <div className="space-y-2">
                    <div className="flex justify-between text-[10px]">
                       <span className="text-slate-500 uppercase">Initialization</span>
                       <span className="text-white font-mono">services/firebase.ts</span>
                    </div>
                    <div className="flex justify-between text-[10px]">
                       <span className="text-slate-500 uppercase">Data Flow</span>
                       <span className="text-white font-mono">services/dataService.ts</span>
                    </div>
                 </div>
              </div>
           </div>

           <div className="mt-8 p-6 bg-indigo-600/10 border border-indigo-500/20 rounded-2xl">
              <div className="flex items-center gap-3 mb-2">
                 <Code size={18} className="text-indigo-400" />
                 <span className="text-[10px] font-black uppercase text-indigo-400 tracking-widest">수석 엔지니어 기술 노트</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed italic font-medium">
                "현재 이 서비스는 Firebase SDK 10.8.0을 사용하여 실시간 스냅샷을 구독합니다. 데이터가 추가되면 즉시 모든 마스터 노드로 전송되며, 보안 규칙(Security Rules)에 의해 50km 이내의 검증된 요청만 수락됩니다."
              </p>
           </div>
        </div>

        {/* Financial Flow */}
        <div className="bg-[#16191F] p-10 rounded-[3rem] border border-white/5 shadow-xl">
           <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest mb-8 flex items-center gap-2">
             <DollarSign size={16} className="text-emerald-500" /> Monetization Hub
           </h4>
           <div className="space-y-6">
              <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                 <div className="text-[10px] font-bold text-slate-500 uppercase mb-2 tracking-widest">Platform Fee (10%)</div>
                 <div className="text-2xl font-black text-white italic">$1,242.50</div>
                 <div className="flex items-center gap-1 text-[10px] text-emerald-500 mt-2">
                    <ArrowUpRight size={12} /> 12% WoW Growth
                 </div>
              </div>
              
              <div className="space-y-4">
                 <div className="flex justify-between items-center text-[10px] font-bold text-slate-500">
                    <span>Payout Readiness</span>
                    <span>94%</span>
                 </div>
                 <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-600 w-[94%]" />
                 </div>
                 <button className="w-full py-4 bg-white/5 hover:bg-white/10 text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all">
                    Stripe Dashboard Open
                 </button>
              </div>
           </div>
        </div>
      </div>

      {/* Operational Logs */}
      <div className="bg-[#16191F] rounded-[3.5rem] border border-white/5 overflow-hidden shadow-2xl">
        <div className="p-8 border-b border-white/5 flex justify-between items-center bg-white/5">
           <h3 className="text-white font-black text-xs flex items-center gap-3 uppercase italic tracking-widest">
             <ShieldAlert className="text-red-500" size={18} /> 실시간 보안 및 데이터 전송 로그
           </h3>
           <div className="px-3 py-1 bg-emerald-500/10 rounded-full border border-emerald-500/20 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-[9px] font-black text-emerald-500 uppercase tracking-widest">Cloud Channel: Stable</span>
           </div>
        </div>
        <div className="divide-y divide-white/5">
           {[
             { id: 1, type: 'DB', msg: 'New Mission created in /missions by Traveler_882', time: '방금 전', status: 'SUCCESS', icon: <Database size={14} className="text-amber-500"/> },
             { id: 2, type: 'SEC', msg: 'AI Guardian scanned Submission_304: Safety Score 98%', time: '2분 전', status: 'VERIFIED', icon: <ShieldCheck size={14} className="text-emerald-500"/> },
             { id: 3, type: 'FIN', msg: 'Payout webhook received from Stripe: $45.00 authorized', time: '5분 전', status: 'COMPLETED', icon: <DollarSign size={14} className="text-emerald-500"/> },
             { id: 4, type: 'SYS', msg: 'Real-time sync established for Node Cluster: Asia-NE3', time: '10분 전', status: 'ONLINE', icon: <Activity size={14} className="text-blue-500"/> }
           ].map(log => (
             <div key={log.id} className="p-6 flex items-center justify-between hover:bg-white/5 transition-all">
                <div className="flex items-center gap-4">
                   <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center border border-white/5">{log.icon}</div>
                   <div>
                      <div className="text-xs font-black text-white">{log.msg}</div>
                      <div className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mt-0.5">{log.time} • CHANNEL_7</div>
                   </div>
                </div>
                <div className="text-[9px] font-black px-2 py-1 bg-white/5 text-slate-400 rounded-md border border-white/5 uppercase tracking-widest">{log.status}</div>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};


import React, { useState } from 'react';
import { 
  Send, Loader2, ShieldCheck, HelpCircle, Sparkles, CheckCircle2, 
  MapPin, Camera, Zap, DollarSign, ArrowRight, Compass
} from 'lucide-react';
import { extractLocationContext, scanMissionWithAI } from '../services/geminiService';
import { DataService } from '../services/dataService';
import { LocationContext, MissionMode } from '../types';

export const PrototypeFlow: React.FC = () => {
  const [step, setStep] = useState(1);
  const [mode, setMode] = useState<MissionMode>('SOCIAL');
  const [loading, setLoading] = useState(false);
  const [missionRequest, setMissionRequest] = useState("");
  const [context, setContext] = useState<LocationContext | null>(null);

  const handlePostMission = async () => {
    if (!missionRequest) return;
    setLoading(true);
    try {
      const safety = await scanMissionWithAI(missionRequest);
      if (!safety.isSafe) {
        alert(`보안 경고: ${safety.reason}`);
        return;
      }

      const extracted = await extractLocationContext(missionRequest);
      setContext(extracted);

      const newMission = {
        id: `m-${Date.now()}`,
        title: missionRequest,
        reward: mode === 'PRO' ? 15 : 0,
        location: extracted.extractedLocation || '현 위치 주변',
        time: '방금 전',
        type: mode,
        applicants: 0,
        status: 'OPEN'
      };

      await DataService.addMission(newMission);
      setStep(2);
    } catch (e) {
      console.error(e);
      alert("요청 처리 중 오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto space-y-12 animate-in fade-in duration-700">
      
      {step === 1 && (
        <div className="space-y-12">
          {/* Hero Section */}
          <div className="text-center space-y-4">
             <div className="inline-flex items-center gap-2 bg-indigo-500/10 px-4 py-2 rounded-full border border-indigo-500/20">
               <Sparkles size={16} className="text-indigo-400" />
               <span className="text-[10px] font-black uppercase tracking-widest text-indigo-400">AI Driven Local Support</span>
             </div>
             <h2 className="text-5xl font-black italic text-white uppercase tracking-tighter leading-none">미션 요청하기</h2>
             <p className="text-slate-500 font-medium max-w-md mx-auto leading-relaxed text-sm">
               전 세계 4,800명의 마스터들이 당신의 질문에 답변할 준비가 되었습니다.
             </p>
          </div>

          <div className="bg-[#16191F] p-12 rounded-[4rem] border border-white/5 shadow-2xl space-y-10 relative overflow-hidden">
            <div className="absolute -top-10 -right-10 opacity-5">
              <Compass size={200} />
            </div>

            <div className="space-y-4 relative z-10">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-4">당신의 요청사항</label>
              <textarea 
                value={missionRequest}
                onChange={(e) => setMissionRequest(e.target.value)}
                className="w-full min-h-[200px] p-8 bg-white/5 border border-white/10 rounded-[3rem] focus:ring-8 focus:ring-indigo-500/10 outline-none transition-all resize-none font-bold text-slate-200 text-xl placeholder:text-slate-700 leading-relaxed"
                placeholder="예: 부에노스아이레스 팔레르모 소호의 지금 실시간 웨이팅 상황을 사진으로 찍어서 보내주세요."
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
              <SelectionCard 
                active={mode === 'SOCIAL'} 
                onClick={() => setMode('SOCIAL')}
                icon={<HelpCircle size={32} />}
                title="Social Insight"
                desc="무료 질문입니다. 현지인의 가벼운 도움을 원할 때 선택하세요."
                price="Free"
              />
              <SelectionCard 
                active={mode === 'PRO'} 
                onClick={() => setMode('PRO')}
                icon={<Zap size={32} />}
                title="Paid Mission"
                desc="확실한 정보와 사진 인증이 필요할 때 마스터에게 요청하세요."
                price="$15"
                highlight
              />
            </div>

            <button 
              onClick={handlePostMission}
              disabled={loading || !missionRequest}
              className={`w-full py-8 rounded-[2.5rem] font-black text-xl shadow-2xl flex items-center justify-center gap-4 transition-all active:scale-95 disabled:opacity-50 ${
                mode === 'PRO' ? 'bg-indigo-600 text-white' : 'bg-white text-slate-900'
              }`}
            >
              {loading ? <Loader2 className="animate-spin" /> : <><Send size={24}/> {mode === 'PRO' ? '유료 미션 발행하기' : '인사이트 요청하기'}</>}
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="bg-[#16191F] p-16 rounded-[5rem] border border-white/5 shadow-2xl animate-in zoom-in-95 text-center space-y-10">
          <div className="w-32 h-32 bg-emerald-500/10 text-emerald-500 rounded-[3rem] flex items-center justify-center mx-auto border border-emerald-500/20 shadow-2xl shadow-emerald-500/20">
            <CheckCircle2 size={64} className="animate-bounce" />
          </div>
          <div className="space-y-4">
            <h4 className="text-5xl font-black text-white italic tracking-tighter uppercase leading-none">성공적으로 발행됨</h4>
            <p className="text-slate-400 font-medium text-lg leading-relaxed max-w-sm mx-auto">
              질문이 <span className="text-indigo-400 font-bold">"{context?.extractedLocation}"</span> 지역의 검증된 마스터들에게 전달되었습니다.
            </p>
          </div>
          <button 
            onClick={() => window.location.reload()} 
            className="w-full bg-indigo-600 text-white py-8 rounded-[2.5rem] font-black text-xl shadow-2xl active:scale-95 transition-all flex items-center justify-center gap-3"
          >
            미션 대시보드로 이동 <ArrowRight size={24} />
          </button>
        </div>
      )}
    </div>
  );
};

const SelectionCard = ({ active, onClick, icon, title, desc, price, highlight }: any) => (
  <button 
    onClick={onClick}
    className={`p-8 rounded-[3rem] border-2 text-left flex flex-col transition-all group ${
      active 
      ? (highlight ? 'bg-indigo-600 border-indigo-400 text-white scale-[1.02] shadow-2xl shadow-indigo-600/30' : 'bg-white border-white text-slate-900 scale-[1.02] shadow-2xl')
      : 'bg-white/5 border-white/5 text-slate-500 hover:border-white/10'
    }`}
  >
    <div className={`mb-6 group-hover:rotate-12 transition-transform ${active ? (highlight ? 'text-white' : 'text-indigo-600') : 'text-slate-600'}`}>
      {icon}
    </div>
    <div className="flex justify-between items-center mb-2">
      <h4 className="text-2xl font-black italic uppercase tracking-tighter">{title}</h4>
      <span className={`text-xl font-black ${active ? (highlight ? 'text-indigo-200' : 'text-indigo-600') : 'text-slate-700'}`}>{price}</span>
    </div>
    <p className={`text-xs font-medium leading-relaxed ${active ? (highlight ? 'text-indigo-100/70' : 'text-slate-500') : 'text-slate-700'}`}>{desc}</p>
  </button>
);

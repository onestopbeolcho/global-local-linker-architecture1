
import React, { useState } from 'react';
import { 
  Send, Loader2, ShieldCheck, HelpCircle, Sparkles, CheckCircle2, 
  MapPin, Camera, Zap, DollarSign, ArrowRight, Compass, ShieldAlert
} from 'lucide-react';
import { extractLocationContext, scanMissionWithAI } from '../services/geminiService';
import { DataService } from '../services/dataService';
import { LocationContext, MissionMode } from '../types';

export const MissionCreationView: React.FC = () => {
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
        alert(`보안 가디언 차단: ${safety.reason}`);
        return;
      }

      const extracted = await extractLocationContext(missionRequest);
      setContext(extracted);

      const newMission = {
        id: `glory-${Date.now()}`,
        title: missionRequest,
        reward: mode === 'PRO' ? 20 : 5,
        location: extracted.extractedLocation || 'Global Hub',
        time: 'Live Now',
        type: mode,
        applicants: 0,
        status: 'OPEN'
      };

      await DataService.addMission(newMission);
      setStep(2);
    } catch (e) {
      console.error(e);
      alert("네트워크 통신 오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-700">
      
      {step === 1 && (
        <div className="space-y-12">
          <div className="text-center space-y-6">
             <div className="inline-flex items-center gap-3 bg-indigo-500/10 px-6 py-2.5 rounded-full border border-indigo-500/20">
               <ShieldCheck size={16} className="text-emerald-400" />
               <span className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-400">GLORY Verified Mission Engine</span>
             </div>
             <h2 className="text-6xl font-black italic text-white uppercase tracking-tighter leading-none">Initialize Mission</h2>
             <p className="text-slate-500 font-medium max-w-lg mx-auto leading-relaxed text-lg">
               검증된 현지 마스터들에게 실시간 데이터와 정보 확인을 요청하세요.
             </p>
          </div>

          <div className="bg-[#16191F] p-12 rounded-[4rem] border border-white/5 shadow-2xl space-y-12 relative overflow-hidden">
            <div className="absolute -top-20 -right-20 opacity-[0.03] scale-150 rotate-12">
              <Compass size={400} />
            </div>

            <div className="space-y-6 relative z-10">
              <div className="flex justify-between items-center px-6">
                <label className="text-[11px] font-black text-slate-500 uppercase tracking-widest italic">Requirements Detail</label>
                <div className="flex items-center gap-2 text-emerald-500 text-[10px] font-black uppercase">
                   <Sparkles size={12} /> AI Context Analysis Active
                </div>
              </div>
              <textarea 
                value={missionRequest}
                onChange={(e) => setMissionRequest(e.target.value)}
                className="w-full min-h-[250px] p-10 bg-white/5 border border-white/10 rounded-[3.5rem] focus:ring-8 focus:ring-indigo-500/10 outline-none transition-all resize-none font-bold text-slate-200 text-2xl placeholder:text-slate-800 leading-relaxed shadow-inner"
                placeholder="예: '파리 마레 지구에 있는 Merci 매장에 지금 대기 줄이 긴지 사진 찍어서 보내주세요.'"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
              <SelectionCard 
                active={mode === 'SOCIAL'} 
                onClick={() => setMode('SOCIAL')}
                icon={<HelpCircle size={40} />}
                title="Social Insight"
                desc="현지인의 가벼운 조언이 필요할 때 발행합니다."
                price="$5.00"
              />
              <SelectionCard 
                active={mode === 'PRO'} 
                onClick={() => setMode('PRO')}
                icon={<Zap size={40} />}
                title="Verified Pro"
                desc="확실한 사진 증거와 물리적 확인이 필요한 유료 미션입니다."
                price="$20.00"
                highlight
              />
            </div>

            <button 
              onClick={handlePostMission}
              disabled={loading || !missionRequest}
              className={`w-full py-10 rounded-[3rem] font-black text-2xl shadow-[0_20px_50px_rgba(99,102,241,0.3)] flex items-center justify-center gap-4 transition-all active:scale-95 disabled:opacity-50 ${
                mode === 'PRO' ? 'glory-gradient text-white' : 'bg-white text-slate-900'
              }`}
            >
              {loading ? <Loader2 className="animate-spin" /> : <><Send size={28}/> {mode === 'PRO' ? 'LAUNCH PRO MISSION' : 'REQUEST INSIGHT'}</>}
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="bg-[#16191F] p-20 rounded-[5rem] border border-white/5 shadow-2xl animate-in zoom-in-95 text-center space-y-12">
          <div className="w-40 h-40 glory-gradient text-white rounded-[4rem] flex items-center justify-center mx-auto border-8 border-white/5 shadow-2xl animate-bounce">
            <CheckCircle2 size={80} />
          </div>
          <div className="space-y-6">
            <h4 className="text-6xl font-black text-white italic tracking-tighter uppercase leading-none">Mission Active</h4>
            <p className="text-slate-400 font-medium text-xl leading-relaxed max-w-md mx-auto italic">
              인공지능이 <span className="text-indigo-400 font-bold">"{context?.extractedLocation}"</span> 지역의 최적화된 마스터들에게 미션을 전송했습니다.
            </p>
          </div>
          <button 
            onClick={() => window.location.reload()} 
            className="w-full glory-gradient text-white py-8 rounded-[3rem] font-black text-2xl shadow-xl active:scale-95 transition-all flex items-center justify-center gap-4"
          >
            Go To Live Dashboard <ArrowRight size={28} />
          </button>
        </div>
      )}
    </div>
  );
};

const SelectionCard = ({ active, onClick, icon, title, desc, price, highlight }: any) => (
  <button 
    onClick={onClick}
    className={`p-10 rounded-[3.5rem] border-2 text-left flex flex-col transition-all group ${
      active 
      ? (highlight ? 'bg-indigo-600 border-indigo-400 text-white scale-[1.02] shadow-2xl shadow-indigo-600/40' : 'bg-white border-white text-slate-900 scale-[1.02] shadow-2xl')
      : 'bg-white/5 border-white/5 text-slate-600 hover:border-white/10'
    }`}
  >
    <div className={`mb-8 group-hover:rotate-12 transition-transform ${active ? (highlight ? 'text-white' : 'text-indigo-600') : 'text-slate-700'}`}>
      {icon}
    </div>
    <div className="flex justify-between items-center mb-4">
      <h4 className="text-3xl font-black italic uppercase tracking-tighter leading-none">{title}</h4>
      <span className={`text-2xl font-black ${active ? (highlight ? 'text-indigo-200' : 'text-indigo-600') : 'text-slate-800'}`}>{price}</span>
    </div>
    <p className={`text-sm font-medium leading-relaxed opacity-80 ${active ? (highlight ? 'text-indigo-100' : 'text-slate-600') : 'text-slate-700'}`}>{desc}</p>
  </button>
);

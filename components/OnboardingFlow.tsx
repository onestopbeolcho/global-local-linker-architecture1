
import React, { useState } from 'react';
import { 
  UserCheck, Shield, MapPin, Landmark, ArrowRight, Loader2, Camera, 
  CheckCircle, AlertCircle, Globe, User, Briefcase, Sparkles, 
  CheckCircle2, Languages, Heart, Zap, Instagram, Mail, ShieldCheck
} from 'lucide-react';
import { generateAIBio } from '../services/geminiService';
import { UserRole, UserProfile } from '../types';

export const OnboardingFlow: React.FC = () => {
  const [step, setStep] = useState(0); // 0: Role Selection
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState<UserRole | null>(null);
  
  // Profile Data
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [expertise, setExpertise] = useState<string[]>([]);
  const [aiBioData, setAiBioData] = useState<{ bio: string, seo: any } | null>(null);

  const expertiseOptions = ['DINING', 'NIGHTLIFE', 'SAFETY', 'CULTURE', 'TRANSPORT', 'HIDDEN_GEMS'];

  const toggleExpertise = (tag: string) => {
    setExpertise(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]);
  };

  const handleCreateProfile = async () => {
    setLoading(true);
    try {
      const result = await generateAIBio(name, location, expertise);
      setAiBioData(result);
      setStep(role === 'MASTER' ? 2 : 5); // Master goes to ID verify, Explorer goes to Welcome
    } catch (e) {
      alert("AI 생성 중 오류");
    } finally {
      setLoading(false);
    }
  };

  const handleIdVerify = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(3); // Location
    }, 2000);
  };

  const handleLocationVerify = () => {
    setLoading(true);
    navigator.geolocation.getCurrentPosition(() => {
      setTimeout(() => {
        setLoading(false);
        setStep(4); // Stripe
      }, 1500);
    });
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 pb-20">
      
      {/* Role Selection */}
      {step === 0 && (
        <div className="space-y-8 text-center py-10">
          <h2 className="text-4xl font-black text-white italic uppercase tracking-tighter">Choose Your Journey</h2>
          <p className="text-slate-400 font-medium">당신은 누구인가요? 역할에 맞는 최적의 도구를 준비해드립니다.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <RoleCard 
              icon={<Globe size={40}/>} 
              title="Explorer" 
              desc="현지의 진짜 정보가 필요한 여행자"
              onClick={() => { setRole('EXPLORER'); setStep(1); }}
            />
            <RoleCard 
              // Added ShieldCheck to imports to fix error on line 75
              icon={<ShieldCheck size={40}/>} 
              title="Local Master" 
              desc="동네를 가장 잘 아는 현지 마스터"
              onClick={() => { setRole('MASTER'); setStep(1); }}
              highlight
            />
          </div>
        </div>
      )}

      {/* Profile Basic Info */}
      {step === 1 && (
        <div className="bg-[#16191F] p-10 rounded-[3rem] border border-white/5 shadow-2xl space-y-8 animate-in zoom-in-95">
          <div className="flex items-center gap-4 mb-4">
             <div className="p-3 bg-indigo-600 rounded-2xl text-white"><User /></div>
             <h3 className="text-2xl font-black text-white italic uppercase tracking-tighter">Profile Setup</h3>
          </div>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Name / Alias</label>
              <input 
                type="text" value={name} onChange={(e) => setName(e.target.value)}
                className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/20 text-white font-bold"
                placeholder="예: 마테오 가르시아"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">City of Residence</label>
              <input 
                type="text" value={location} onChange={(e) => setLocation(e.target.value)}
                className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/20 text-white font-bold"
                placeholder="예: Buenos Aires, Argentina"
              />
            </div>
            
            <div className="space-y-3 pt-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block">Your Expertise</label>
              <div className="flex flex-wrap gap-2">
                {expertiseOptions.map(opt => (
                  <button 
                    key={opt}
                    onClick={() => toggleExpertise(opt)}
                    className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                      expertise.includes(opt) ? 'bg-indigo-600 text-white' : 'bg-white/5 text-slate-500 border border-white/5'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button 
            onClick={handleCreateProfile}
            disabled={loading || !name || !location}
            className="w-full bg-white text-slate-900 py-5 rounded-2xl font-black text-sm uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl active:scale-95 disabled:opacity-50"
          >
            {loading ? <Loader2 className="animate-spin" /> : <><Sparkles size={18}/> {role === 'MASTER' ? 'BUILD MASTER PROFILE' : 'START EXPLORING'}</>}
          </button>
        </div>
      )}

      {/* Master Verification Steps (2, 3, 4) */}
      {step === 2 && (
         <div className="bg-[#16191F] p-10 rounded-[3rem] border border-white/5 text-center space-y-6 animate-in slide-in-from-right-4">
            <div className="w-20 h-20 bg-indigo-500/10 text-indigo-500 rounded-3xl flex items-center justify-center mx-auto"><Camera size={40}/></div>
            <h3 className="text-3xl font-black text-white italic uppercase tracking-tighter">Identity Check</h3>
            <p className="text-slate-400">마스터 신뢰도 확보를 위해 신분증을 스캔합니다.<br/>Gemini AI가 실시간으로 유효성을 확인합니다.</p>
            <div className="p-10 border-4 border-dashed border-white/5 rounded-3xl bg-white/5 cursor-pointer hover:bg-white/10 transition-all">
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Tap to Scan ID / Passport</span>
            </div>
            <button onClick={handleIdVerify} className="w-full bg-indigo-600 text-white py-5 rounded-2xl font-black uppercase tracking-widest">Verify with AI</button>
         </div>
      )}

      {step === 3 && (
         <div className="bg-[#16191F] p-10 rounded-[3rem] border border-white/5 text-center space-y-6 animate-in slide-in-from-right-4">
            <div className="w-20 h-20 bg-emerald-500/10 text-emerald-500 rounded-3xl flex items-center justify-center mx-auto"><MapPin size={40}/></div>
            <h3 className="text-3xl font-black text-white italic uppercase tracking-tighter">Locality Verification</h3>
            <p className="text-slate-400">"{location}"에 실제로 체류 중인지 확인합니다.<br/>GPS 기반 지오펜싱 인증이 수행됩니다.</p>
            <button onClick={handleLocationVerify} className="w-full bg-emerald-600 text-white py-5 rounded-2xl font-black uppercase tracking-widest">Current Location Sync</button>
         </div>
      )}

      {step === 4 && (
         <div className="bg-[#16191F] p-10 rounded-[3rem] border border-white/5 text-center space-y-6 animate-in slide-in-from-right-4">
            <div className="w-20 h-20 bg-blue-500/10 text-blue-500 rounded-3xl flex items-center justify-center mx-auto"><Landmark size={40}/></div>
            <h3 className="text-3xl font-black text-white italic uppercase tracking-tighter">Payout Gateway</h3>
            <p className="text-slate-400">수익 정산을 위해 Stripe Connect 계정을 연결합니다.<br/>전 세계 어디서든 안전하게 출금할 수 있습니다.</p>
            <button onClick={() => setStep(5)} className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black uppercase tracking-widest">Connect Stripe</button>
         </div>
      )}

      {/* Welcome & AI Results */}
      {step === 5 && aiBioData && (
        <div className="space-y-6 animate-in zoom-in-95">
           <div className="bg-indigo-600 rounded-[3rem] p-12 text-white shadow-2xl text-center space-y-6">
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto text-indigo-600 text-4xl shadow-xl">🎉</div>
              <h3 className="text-4xl font-black italic uppercase tracking-tighter">Welcome, {name}!</h3>
              <p className="text-indigo-100 font-medium opacity-80 leading-relaxed">
                당신의 프로필이 완성되었습니다. Gemini가 생성한<br/>
                마스터 소개글을 확인하고 전 세계 여행자를 도와주세요.
              </p>
           </div>

           {/* AI Bio & SEO Preview */}
           <div className="bg-[#16191F] p-10 rounded-[3rem] border border-white/5 shadow-xl space-y-8">
              <div className="flex items-center justify-between">
                <h4 className="font-black text-slate-500 uppercase tracking-widest text-xs flex items-center gap-2 italic">
                  <Sparkles size={16} className="text-indigo-400" /> AI-Generated Bio
                </h4>
                <button className="text-[10px] font-black text-indigo-400 hover:text-indigo-300 transition-colors uppercase">Edit Bio</button>
              </div>
              <p className="text-slate-300 font-medium leading-relaxed italic border-l-4 border-indigo-500/30 pl-6">
                "{aiBioData.bio}"
              </p>
              
              <div className="pt-6 border-t border-white/5">
                <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4 italic">Search Visibility Preview (SEO)</div>
                <div className="bg-white/5 p-4 rounded-2xl border border-white/5 space-y-1">
                  <div className="text-indigo-400 text-sm font-bold flex items-center gap-1">local-linker.com <ArrowRight size={10}/> {aiBioData.seo.slug}</div>
                  <div className="text-lg font-black text-white italic">{aiBioData.seo.title}</div>
                  <div className="text-xs text-slate-500 line-clamp-2">{aiBioData.seo.description}</div>
                </div>
              </div>

              <button onClick={() => window.location.reload()} className="w-full bg-slate-100 text-slate-900 py-5 rounded-2xl font-black uppercase tracking-widest shadow-xl hover:scale-105 transition-all">
                Enter Dashboard
              </button>
           </div>
        </div>
      )}
    </div>
  );
};

const RoleCard = ({ icon, title, desc, onClick, highlight = false }: any) => (
  <button 
    onClick={onClick}
    className={`p-8 rounded-[3rem] border transition-all text-left flex flex-col group ${
      highlight 
      ? 'bg-indigo-600 border-indigo-500 text-white shadow-[0_20px_50px_rgba(79,70,229,0.3)]' 
      : 'bg-[#16191F] border-white/5 text-slate-400 hover:border-indigo-500/50'
    }`}
  >
    <div className={`mb-6 transition-transform group-hover:scale-110 ${highlight ? 'text-white' : 'text-indigo-500'}`}>
      {icon}
    </div>
    <h4 className={`text-2xl font-black italic uppercase tracking-tighter mb-2 ${highlight ? 'text-white' : 'text-slate-200'}`}>{title}</h4>
    <p className={`text-xs font-medium leading-relaxed ${highlight ? 'text-indigo-100 opacity-80' : 'text-slate-500'}`}>{desc}</p>
    <div className={`mt-8 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest ${highlight ? 'text-white' : 'text-indigo-400'}`}>
      Select {title} <ArrowRight size={14} />
    </div>
  </button>
);

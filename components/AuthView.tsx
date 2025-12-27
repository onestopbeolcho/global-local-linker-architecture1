
import React, { useState } from 'react';
import { 
  Globe, Loader2, Rocket, Key, 
  Mail, ArrowRight, ShieldCheck, Sparkles, Zap
} from 'lucide-react';
import { auth, googleProvider } from '../services/firebase';
import { signInWithPopup } from 'firebase/auth';
import { DataService } from '../services/dataService';

interface AuthViewProps {
  onLoginSuccess: (user: any) => void;
  onGuestAccess: () => void;
}

export const AuthView: React.FC<AuthViewProps> = ({ onLoginSuccess, onGuestAccess }) => {
  const [loading, setLoading] = useState<string | null>(null);

  const handleGoogleLogin = async () => {
    setLoading('GOOGLE');
    try {
      if (!auth) throw new Error("Authentication failed");
      const result = await signInWithPopup(auth, googleProvider);
      const syncedUser = await DataService.syncUserProfile(result.user);
      onLoginSuccess(syncedUser || result.user);
    } catch (error) {
      console.error("Login Error:", error);
      alert("연결 중 문제가 발생했습니다. 다시 시도해 주세요.");
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="bg-[#16191F] w-full p-12 rounded-[3.5rem] border border-white/10 shadow-[0_40px_100px_rgba(0,0,0,0.8)] font-inter relative overflow-hidden">
      <div className="absolute -top-24 -right-24 w-64 h-64 blur-[100px] opacity-20 bg-indigo-600"></div>

      <div className="text-center space-y-6 mb-12 relative z-10">
        <div className="w-24 h-24 rounded-[2.5rem] glory-gradient flex items-center justify-center mx-auto shadow-2xl">
          <Globe size={48} className="text-white" />
        </div>
        <div className="space-y-2">
          <h2 className="text-4xl font-black italic uppercase tracking-tighter text-white">GLORY LINK</h2>
          <p className="text-slate-400 font-medium text-sm">전 세계 마스터와 당신을 잇는 통로</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 mb-10 relative z-10">
        <div className="flex items-center gap-4 p-5 bg-white/5 rounded-2xl border border-white/5">
           <Zap className="text-yellow-400" size={24} />
           <div className="text-left">
              <div className="text-xs font-black text-white uppercase tracking-widest">자동 가입 시스템</div>
              <div className="text-[10px] text-slate-500">별도 양식 없이 구글 계정으로 즉시 시작</div>
           </div>
        </div>
        <div className="flex items-center gap-4 p-5 bg-white/5 rounded-2xl border border-white/5">
           <ShieldCheck className="text-emerald-500" size={24} />
           <div className="text-left">
              <div className="text-xs font-black text-white uppercase tracking-widest">데이터 안심 보호</div>
              <div className="text-[10px] text-slate-500">당신의 활동은 안전하게 보호되고 동기화됩니다</div>
           </div>
        </div>
      </div>

      <div className="space-y-4 relative z-10">
        <button 
          onClick={handleGoogleLogin}
          disabled={!!loading}
          className="w-full bg-white text-slate-900 py-6 rounded-[2rem] font-black text-sm uppercase tracking-widest flex items-center justify-center gap-4 shadow-xl hover:bg-slate-100 transition-all active:scale-95 disabled:opacity-50"
        >
          {loading === 'GOOGLE' ? (
            <div className="flex items-center gap-3">
              <Loader2 size={20} className="animate-spin" />
              <span>연결 중...</span>
            </div>
          ) : (
            <>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              구글로 시작하기
            </>
          )}
        </button>

        <button 
          onClick={() => onGuestAccess()}
          className="w-full bg-slate-800/50 text-slate-500 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-white/5 hover:text-white transition-all active:scale-95"
        >
          둘러보기 <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
};

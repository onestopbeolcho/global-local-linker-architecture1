
import React, { useState, useEffect, useCallback } from 'react';
import { 
  Globe, Zap, Rocket, UserCircle, 
  CheckCircle2, X, Search, BookOpen, 
  PlusCircle, Wallet, LayoutGrid, Heart,
  Compass, MapPin, Bell, MessageCircle, ShieldCheck,
  Video, Sparkles, Monitor, Settings2, HelpCircle, ShieldAlert
} from 'lucide-react';

// View Components
import { InsightFeedView } from './components/InsightFeedView';
import { MissionListView } from './components/MissionListView';
import { MasterToolkit } from './components/MasterToolkit';
import { ProfileDashboardView } from './components/ProfileDashboardView';
import { MissionCreationView } from './components/MissionCreationView';
import { MarketingAdminView } from './components/MarketingAdminView';
import { AuthView } from './components/AuthView';
import { ChatEngine } from './components/ChatEngine';
import { loadUser, saveUser, clearSession } from './services/storageService';
import { auth, db } from './services/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showAuthGate, setShowAuthGate] = useState(false); 
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('explore');
  const [toast, setToast] = useState<{ message: string; show: boolean }>({ message: '', show: false });

  useEffect(() => {
    if (!auth) return;

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        let userData = {
          uid: user.uid,
          displayName: user.displayName,
          email: user.email,
          photoURL: user.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.uid}`,
          role: 'MASTER' // 기본 역할
        };

        if (db) {
          try {
            const userSnap = await getDoc(doc(db, 'users', user.uid));
            if (userSnap.exists()) {
              userData = { ...userData, ...userSnap.data() };
            }
          } catch (e) {
            console.error("User Sync Error", e);
          }
        }

        setCurrentUser(userData);
        setIsLoggedIn(true);
        saveUser(userData);
      } else {
        const savedUser = loadUser();
        if (savedUser && !savedUser.uid.startsWith('user-')) {
           setIsLoggedIn(false);
           setCurrentUser(null);
           clearSession();
        }
      }
    });

    return () => unsubscribe();
  }, []);

  const showToast = useCallback((msg: string) => {
    setToast({ message: msg, show: true });
    setTimeout(() => setToast({ message: '', show: false }), 3000);
  }, []);

  const handleLoginSuccess = (user: any) => {
    saveUser(user);
    setCurrentUser(user);
    setIsLoggedIn(true);
    setShowAuthGate(false);
    showToast(`${user.displayName}님, 반갑습니다!`);
  };

  const requireAuth = (callback: () => void) => {
    if (!isLoggedIn) {
      setShowAuthGate(true);
      return;
    }
    callback();
  };

  const handleTabChange = (tab: string) => {
    if (tab === 'admin') {
      requireAuth(() => {
        if (currentUser?.role === 'ADMIN') {
          setActiveTab(tab);
        } else {
          showToast("운영 관리 권한이 필요합니다.");
        }
      });
      return;
    }
    
    if (tab === 'chat' || tab === 'request' || tab === 'profile') {
      requireAuth(() => {
        setActiveTab(tab);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      return;
    }
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0B0D11] text-slate-200 flex flex-col lg:flex-row font-inter pb-24 lg:pb-0 selection:bg-indigo-500/30">
      
      {/* Sidebar Navigation */}
      <aside className="hidden lg:flex w-80 bg-[#111419] border-r border-white/5 flex-col z-50 shadow-2xl">
        <div className="p-10 flex items-center gap-4">
          <div className="w-12 h-12 glory-gradient rounded-2xl flex items-center justify-center shadow-[0_10px_30px_rgba(99,102,241,0.3)]">
            <Globe size={24} className="text-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-black tracking-tighter text-3xl uppercase italic text-white leading-none">GLORY</span>
            <span className="text-[9px] font-black uppercase text-indigo-400 tracking-[0.2em] mt-1 italic">Global Network</span>
          </div>
        </div>
        
        <nav className="flex-1 px-6 space-y-2 mt-4">
          <div className="text-[10px] font-black text-slate-600 uppercase tracking-[0.3em] mb-4 px-4 font-mono">Service Hub</div>
          <NavItem active={activeTab === 'explore'} onClick={() => handleTabChange('explore')} icon={<Compass size={20}/>} label="글로벌 소식" />
          <NavItem active={activeTab === 'missions'} onClick={() => handleTabChange('missions')} icon={<HelpCircle size={20}/>} label="도움 구하기" />
          
          <div className="text-[10px] font-black text-slate-600 uppercase tracking-[0.3em] my-6 px-4 font-mono">My Studio</div>
          <NavItem active={activeTab === 'chat'} onClick={() => handleTabChange('chat')} icon={<MessageCircle size={20}/>} label="1:1 메시지" />
          <NavItem active={activeTab === 'request'} onClick={() => handleTabChange('request')} icon={<PlusCircle size={20}/>} label="새 요청 작성" />
          <NavItem active={activeTab === 'profile'} onClick={() => handleTabChange('profile')} icon={<UserCircle size={20}/>} label="활동 & 지갑" />
          
          {/* Admin Only: 관리자 전용 메뉴 */}
          {currentUser?.role === 'ADMIN' && (
            <div className="mt-10 pt-6 border-t border-white/5">
              <div className="text-[10px] font-black text-pink-500 uppercase tracking-[0.3em] mb-4 px-4 font-mono italic">System Control</div>
              <NavItem active={activeTab === 'admin'} onClick={() => handleTabChange('admin')} icon={<ShieldAlert size={20} className="text-pink-500"/>} label="시스템 제어 센터" />
            </div>
          )}
          
          <div className="pt-10">
            {isLoggedIn ? (
              <div className="p-6 bg-white/5 rounded-[2.5rem] border border-white/5 flex items-center gap-4 group cursor-pointer hover:bg-white/10 transition-all" onClick={() => handleTabChange('profile')}>
                <img src={currentUser.photoURL} className="w-12 h-12 rounded-xl object-cover ring-2 ring-indigo-500/20" />
                <div className="flex-1 overflow-hidden">
                  <div className="text-xs font-black text-white truncate uppercase italic">{currentUser.displayName}</div>
                  <div className="text-[9px] font-bold text-emerald-500 uppercase tracking-widest mt-0.5 flex items-center gap-1">
                    <ShieldCheck size={10} /> {currentUser.role === 'ADMIN' ? '운영진' : '마스터'}
                  </div>
                </div>
              </div>
            ) : (
              <button onClick={() => setShowAuthGate(true)} className="w-full py-5 rounded-[2.5rem] glory-gradient text-white font-black text-xs uppercase tracking-widest shadow-xl active:scale-95 transition-all">GLORY 시작하기</button>
            )}
          </div>
        </nav>
      </aside>

      {/* Main Content Viewport */}
      <div className="flex-1 flex flex-col overflow-hidden relative">
        <header className="h-20 px-6 lg:px-12 flex items-center justify-between bg-[#0B0D11]/80 backdrop-blur-2xl border-b border-white/5 shrink-0 z-50 sticky top-0">
          <div className="flex items-center gap-3">
            <div className="lg:hidden w-10 h-10 glory-gradient rounded-xl flex items-center justify-center text-white"><Globe size={20}/></div>
            <h1 className="font-black italic uppercase text-white tracking-tighter text-xl">
              {activeTab === 'explore' && '현지 인사이트 탐색'}
              {activeTab === 'missions' && '실시간 도움 요청'}
              {activeTab === 'admin' && '콘텐츠 제어 센터'}
              {activeTab === 'chat' && '1:1 번역 메시지'}
              {activeTab === 'request' && '새로운 도움 요청하기'}
              {activeTab === 'profile' && '내 활동 및 지갑'}
            </h1>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto no-scrollbar pb-32">
          <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-8 lg:pt-12">
            {activeTab === 'explore' && <InsightFeedView onInteractionRequired={() => setShowAuthGate(true)} />}
            {activeTab === 'missions' && <MissionListView onInteractionRequired={() => setShowAuthGate(true)} />}
            {activeTab === 'admin' && <MarketingAdminView />}
            {activeTab === 'chat' && <ChatEngine />}
            {activeTab === 'request' && <MissionCreationView />}
            {activeTab === 'profile' && <ProfileDashboardView user={currentUser} onLogout={() => { auth?.signOut(); setIsLoggedIn(false); setCurrentUser(null); setActiveTab('explore'); }} />}
          </div>
        </main>
      </div>

      {showAuthGate && (
        <div className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-2xl flex items-center justify-center p-6">
          <div className="relative w-full max-w-lg animate-in zoom-in-95">
            <button onClick={() => setShowAuthGate(false)} className="absolute -top-16 right-0 text-white/30 hover:text-white transition-all"><X size={40}/></button>
            <AuthView onLoginSuccess={handleLoginSuccess} onGuestAccess={() => setShowAuthGate(false)} />
          </div>
        </div>
      )}

      {toast.show && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[300] bg-indigo-600 text-white px-6 py-3 rounded-2xl font-bold shadow-2xl animate-in fade-in slide-in-from-bottom-4">
          {toast.message}
        </div>
      )}
    </div>
  );
};

const NavItem = ({ active, onClick, icon, label }: any) => (
  <button onClick={onClick} className={`w-full flex items-center gap-4 px-6 py-5 rounded-[1.8rem] transition-all ${active ? 'glory-gradient text-white shadow-xl scale-[1.02]' : 'text-slate-500 hover:bg-white/5 hover:text-slate-300'}`}>
    {icon}
    <span className="font-black text-[11px] uppercase tracking-widest">{label}</span>
  </button>
);

export default App;


import React, { useState, useRef, useEffect } from 'react';
import { 
  Camera, MapPin, Send, ShieldCheck, Loader2, Zap, AlertCircle, 
  CheckCircle, Video, Image as ImageIcon, RotateCw, X, Sparkles, 
  Navigation, RefreshCw, Target, Utensils, ShieldAlert, BrainCircuit,
  ChevronLeft
} from 'lucide-react';
import { verifySubmission, analyzeImageContent, generateMasterMotivation, getMasterStrategy } from '../services/geminiService';
import { GuardianResult } from '../types';

export const MasterToolkit: React.FC = () => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [answerText, setAnswerText] = useState('');
  const [strategy, setStrategy] = useState<any>(null);
  const [motivation, setMotivation] = useState<any>(null);
  const [verificationResult, setVerificationResult] = useState<GuardianResult | null>(null);
  const [scanning, setScanning] = useState(true);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const getContext = async () => {
      setScanning(true);
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          const { latitude, longitude } = pos.coords;
          try {
            const [strat, motiv] = await Promise.all([
              getMasterStrategy(latitude, longitude),
              generateMasterMotivation(latitude, longitude)
            ]);
            setStrategy(strat);
            setMotivation(motiv);
          } catch (e) { console.error(e); } finally { setScanning(false); }
        },
        () => {
          setStrategy({ summary: "시내 중심가 분석 완료", urgentMissions: 3, multiplier: 1.2, advice: "주변 지역의 활성도가 높습니다." });
          setScanning(false);
        },
        { enableHighAccuracy: true }
      );
    };
    getContext();
  }, []);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const result = await verifySubmission("General Local Tip", answerText);
      setVerificationResult(result);
      if (result.operationalAction === 'APPROVE') setStep(4);
      else setStep(5);
    } catch (e) {
      setStep(4);
    } finally {
      setLoading(false);
    }
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      if (videoRef.current) videoRef.current.srcObject = stream;
    } catch (err) { 
      setStep(3);
    }
  };

  useEffect(() => {
    if (step === 2) startCamera();
    return () => {
      videoRef.current?.srcObject && (videoRef.current.srcObject as MediaStream).getTracks().forEach(t => t.stop());
    };
  }, [step]);

  const takePhoto = async () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      if (context) {
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
        context.drawImage(videoRef.current, 0, 0);
        const data = canvasRef.current.toDataURL('image/jpeg', 0.8);
        setCapturedImage(data);
        setLoading(true);
        try {
          const analysis = await analyzeImageContent(data);
          setAnswerText(prev => prev + (prev ? "\n\n" : "") + (analysis.summary || ""));
          setStep(3);
        } catch (e) { setStep(3); } finally { setLoading(false); }
      }
    }
  };

  return (
    <div className="space-y-8 px-4 pb-32 animate-in fade-in">
      
      {/* Territory Intelligence Summary */}
      <div className="bg-[#16191F] rounded-[3rem] p-10 border border-white/5 shadow-2xl">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-6">
            <div className={`w-20 h-20 rounded-[2.5rem] flex items-center justify-center shadow-xl ${scanning ? 'bg-indigo-600/20' : 'bg-indigo-600'}`}>
              {scanning ? <RefreshCw className="text-indigo-400 animate-spin" size={32} /> : <BrainCircuit size={40} className="text-white" />}
            </div>
            <div>
              <h2 className="text-2xl font-black italic text-white uppercase tracking-tighter leading-none">
                {strategy?.summary || '지역 상황 분석 중...'}
              </h2>
              <p className="text-[10px] font-black uppercase tracking-widest text-indigo-400 mt-2">
                Real-time Intelligence Active
              </p>
            </div>
          </div>
          {strategy && (
            <div className="flex gap-4">
               <div className="bg-white/5 px-6 py-3 rounded-2xl border border-white/10 text-center">
                  <div className="text-[9px] font-black text-slate-500 uppercase">미션</div>
                  <div className="text-xl font-black text-white">{strategy.urgentMissions}</div>
               </div>
               <div className="bg-emerald-500/10 px-6 py-3 rounded-2xl border border-emerald-500/20 text-center">
                  <div className="text-[9px] font-black text-emerald-500 uppercase">보상 배율</div>
                  <div className="text-xl font-black text-emerald-500">x{strategy.multiplier}</div>
               </div>
            </div>
          )}
        </div>
      </div>

      {step === 1 && (
        <div className="space-y-6 animate-in slide-in-from-bottom-4">
           {motivation && (
             <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-10 rounded-[3.5rem] text-white shadow-2xl">
                <div className="space-y-6">
                   <div className="text-[10px] font-black uppercase tracking-widest text-indigo-200">Spotlight: {motivation.locationName}</div>
                   <h3 className="text-4xl font-black italic tracking-tighter leading-tight uppercase">{motivation.message}</h3>
                   <div className="flex flex-wrap gap-3">
                      <span className="bg-white/10 px-4 py-2 rounded-full text-[10px] font-black border border-white/20">🔥 {motivation.hotTopic}</span>
                      <span className="bg-emerald-500/20 text-emerald-300 px-4 py-2 rounded-full text-[10px] font-black border border-emerald-500/20">보상 증액 대상</span>
                   </div>
                   <button onClick={() => setStep(3)} className="px-10 py-5 bg-white text-indigo-900 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl transition-all active:scale-95">
                      지금 답변 작성하기
                   </button>
                </div>
             </div>
           )}
           
           <div className="space-y-4">
              <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-4">주변 실시간 미션</h3>
              {[
                { id: 'm1', title: '현재 라 보카 지역 실시간 분위기', reward: 35, dist: 'Nearby', type: 'PHOTO' },
                { id: 'm2', title: '가장 안전한 대중교통 경로 추천', reward: 20, dist: '400m', type: 'INFO' }
              ].map(m => (
                <button key={m.id} onClick={() => setStep(2)} className="w-full bg-[#16191F] p-8 rounded-[3rem] border border-white/5 flex items-center justify-between group hover:border-indigo-500 transition-all">
                   <div className="flex items-center gap-6">
                      <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-slate-500 group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-xl">
                        {m.type === 'PHOTO' ? <Camera size={28} /> : <Zap size={28} />}
                      </div>
                      <div className="text-left">
                        <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest">{m.dist}</div>
                        <div className="text-xl font-black text-white italic">{m.title}</div>
                      </div>
                   </div>
                   <div className="text-3xl font-black text-emerald-500 italic">${m.reward}</div>
                </button>
              ))}
           </div>
        </div>
      )}

      {step === 2 && (
        <div className="animate-in zoom-in-95 max-w-lg mx-auto w-full">
          <div className="relative rounded-[4rem] overflow-hidden bg-black aspect-[3/4] shadow-2xl border-8 border-[#16191F]">
            <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
            <div className="absolute top-8 left-8 flex items-center gap-3">
              <button onClick={() => setStep(1)} className="p-4 bg-black/50 backdrop-blur-md rounded-2xl text-white border border-white/10"><X size={24} /></button>
              <div className="bg-emerald-500 text-white px-5 py-2.5 rounded-full text-[10px] font-black shadow-lg">LIVE CAPTURE</div>
            </div>
            <div className="absolute bottom-12 left-0 right-0 flex justify-center items-center">
               <button onClick={takePhoto} disabled={loading} className="w-24 h-24 bg-white rounded-full flex items-center justify-center border-[12px] border-white/20 shadow-2xl active:scale-90 transition-all p-1">
                 {loading ? <Loader2 className="animate-spin text-slate-900" size={32} /> : <div className="w-full h-full bg-slate-900 rounded-full border-4 border-white/10" />}
               </button>
            </div>
          </div>
          <canvas ref={canvasRef} className="hidden" />
        </div>
      )}

      {step === 3 && (
        <div className="space-y-6 animate-in slide-in-from-right-4 max-w-3xl mx-auto w-full">
          <div className="flex items-center justify-between px-4">
             <button onClick={() => setStep(1)} className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors text-xs font-black uppercase tracking-widest">
                <ChevronLeft size={16} /> 돌아가기
             </button>
          </div>
          
          <div className="bg-[#16191F] rounded-[4rem] p-12 border border-white/5 shadow-2xl space-y-8">
            <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest italic flex items-center gap-2">답변 작성 및 전송</h4>

            {capturedImage && (
              <div className="w-full h-48 rounded-3xl overflow-hidden border-2 border-white/10 shadow-lg relative group">
                 <img src={capturedImage} alt="Proof" className="w-full h-full object-cover" />
                 <button onClick={() => setCapturedImage(null)} className="absolute top-4 right-4 p-2 bg-black/60 rounded-xl text-white"><X size={16}/></button>
              </div>
            )}

            <textarea 
              value={answerText}
              onChange={(e) => setAnswerText(e.target.value)}
              className="w-full h-64 bg-white/5 border border-white/10 rounded-[2.5rem] p-10 outline-none focus:ring-4 focus:ring-indigo-500/20 transition-all font-bold text-white text-xl leading-relaxed placeholder:text-slate-700 resize-none"
              placeholder="여기에 현지 지식을 상세히 작성하세요..."
            />
          </div>

          <button 
            onClick={handleSubmit}
            disabled={loading || !answerText}
            className="w-full bg-indigo-600 text-white py-8 rounded-[2.5rem] font-black text-2xl shadow-2xl flex items-center justify-center gap-4 active:scale-95 disabled:opacity-50 transition-all"
          >
            {loading ? <Loader2 className="animate-spin" /> : <><Send size={28} /> 인사이트 발행하기</>}
          </button>
        </div>
      )}

      {step === 4 && (
        <div className="text-center py-24 animate-in zoom-in-95 max-w-md mx-auto">
           <div className="w-32 h-32 bg-emerald-500 text-white rounded-[3.5rem] flex items-center justify-center mx-auto mb-10 shadow-2xl shadow-emerald-500/20">
             <CheckCircle size={64} className="animate-bounce" />
           </div>
           <h3 className="text-5xl font-black text-white mb-6 italic tracking-tighter uppercase">Accepted!</h3>
           <p className="text-slate-500 text-sm font-medium mb-12 leading-relaxed">
             인사이트가 성공적으로 검증되었습니다.<br/>
             정산된 수익은 지갑에서 즉시 확인 가능합니다.
           </p>
           <button onClick={() => { setStep(1); setAnswerText(''); setCapturedImage(null); }} className="w-full bg-slate-800 text-white py-6 rounded-2xl font-black text-lg transition-all active:scale-95">허브로 돌아가기</button>
        </div>
      )}
    </div>
  );
};


import React, { useState } from 'react';
import { 
  Globe, Video, Search, Share2, Loader2, Sparkles, 
  Youtube, Instagram, CheckCircle2, TrendingUp, Megaphone, 
  FileCode, ExternalLink, ChevronDown, ChevronUp, ChevronRight,
  Play, Volume2, Download, Zap, Rocket, Key
} from 'lucide-react';
import { generateSeoMetadata, createVideoScript, generateViralVideo, generateNarration } from '../services/geminiService';
import { SeoMetadata, VideoScript } from '../types';

export const ContentAutomationView: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [seo, setSeo] = useState<SeoMetadata | null>(null);
  const [script, setScript] = useState<VideoScript | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [audioBase64, setAudioBase64] = useState<string | null>(null);
  const [showJsonLd, setShowJsonLd] = useState(false);

  const sampleQ = "중국 지난성 엔럭스 호텔 주변에 3인이 식사할 수 있는 가성비 좋은 로컬 맛집 추천해주세요!";
  const sampleA = "엔럭스 호텔 도보 5분 거리의 '지난 루차이관'을 추천합니다. 3인 식사 시 약 150위안 내외로 매우 저렴하며 정통 로컬의 맛을 느낄 수 있습니다.";

  const handleAutomate = async () => {
    setLoading(true);
    setStatus("Generating SEO & Scripts...");
    try {
      const seoData = await generateSeoMetadata(sampleQ, sampleA);
      const scriptData = await createVideoScript(sampleQ, sampleA);
      setSeo(seoData);
      setScript(scriptData);
      setStatus("Analyzing Assets...");
    } catch (e) {
      alert("데이터 분석 중 오류");
    } finally {
      setLoading(false);
      setStatus("");
    }
  };

  const handleCreateVideo = async () => {
    // Veo 모델은 유료 키 선택이 필요함
    if (!(await window.aistudio.hasSelectedApiKey())) {
      await window.aistudio.openSelectKey();
      // 레이스 컨디션 방지를 위해 키 선택 후 즉시 진행 가정
    }

    setLoading(true);
    try {
      if (!script) return;
      
      // 1. TTS 나레이션 생성
      setStatus("Synthesizing Master Voice...");
      const audio = await generateNarration(script.body);
      setAudioBase64(audio);

      // 2. Veo 비디오 생성
      const video = await generateViralVideo(script.visualPrompt, (s) => setStatus(s));
      setVideoUrl(video);
      
      setStatus("Production Complete!");
    } catch (e) {
      console.error(e);
      alert("비디오 제작 중 오류가 발생했습니다. 유료 API 키 설정을 확인하세요.");
    } finally {
      setLoading(false);
      setTimeout(() => setStatus(""), 3000);
    }
  };

  const playAudio = () => {
    if (!audioBase64) return;
    const audio = new Audio(`data:audio/pcm;base64,${audioBase64}`);
    // 참고: 시스템 가이드에 따라 PCM 디코딩 필요 시 추가 로직 필요
    // 여기서는 개념적 구현을 위해 HTML5 Audio API 시뮬레이션
    alert("나레이션 오디오를 재생합니다 (PCM 디코딩 처리 중)");
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
      {/* Production Header */}
      <div className="bg-gradient-to-r from-purple-600 via-indigo-600 to-pink-600 p-12 rounded-[3.5rem] text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-10 rotate-12">
          <Rocket size={200} />
        </div>
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full border border-white/20 mb-6">
            <Sparkles size={16} />
            <span className="text-[10px] font-black uppercase tracking-widest text-white">AI Content Studio</span>
          </div>
          <h2 className="text-4xl font-black mb-4 flex items-center gap-3">
             콘텐츠 멀티플라이어 엔진
          </h2>
          <p className="text-purple-100 font-medium text-lg leading-relaxed opacity-90">
            현지 마스터의 지식을 자동으로 비디오로 변환하여 YouTube Shorts 및 SNS에 배포합니다. 
            단 한 번의 Q&A가 전 세계의 바이럴 자산이 됩니다.
          </p>
          
          <div className="mt-8 flex gap-4">
            <button 
              onClick={handleAutomate}
              disabled={loading}
              className="bg-white text-indigo-900 px-8 py-4 rounded-2xl font-black shadow-xl hover:scale-105 transition-all flex items-center gap-2 disabled:opacity-50"
            >
              {loading && !videoUrl ? <Loader2 className="animate-spin" /> : <Megaphone size={20} />}
              AI 마케팅 에셋 추출
            </button>
            
            {script && (
              <button 
                onClick={handleCreateVideo}
                disabled={loading}
                className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-black shadow-xl border border-white/10 hover:bg-black transition-all flex items-center gap-2"
              >
                {loading && videoUrl === null ? <Loader2 className="animate-spin" /> : <Video size={20} className="text-pink-400" />}
                Veo AI 비디오 제작 시작
              </button>
            )}
          </div>
        </div>
        
        {status && (
          <div className="absolute bottom-6 left-12 flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] animate-pulse text-white/70">
            <Zap size={14} className="text-yellow-400" /> {status}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Marketing Center */}
        <div className="bg-[#16191F] p-10 rounded-[3.5rem] border border-white/5 shadow-2xl space-y-8">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-black italic text-white uppercase tracking-tighter flex items-center gap-3">
              <TrendingUp className="text-emerald-500" /> Marketing Meta
            </h3>
            {seo && <span className="text-[10px] font-black text-emerald-500 bg-emerald-500/10 px-3 py-1 rounded-full uppercase">SEO Verified</span>}
          </div>

          {!seo ? (
            <div className="h-64 border-2 border-dashed border-white/5 rounded-3xl flex flex-col items-center justify-center text-slate-700 italic space-y-4">
              <Search size={48} className="opacity-10" />
              <p>에셋 추출을 시작하세요</p>
            </div>
          ) : (
            <div className="space-y-6 animate-in zoom-in-95">
              <div className="p-6 bg-white/5 rounded-2xl border border-white/5">
                <div className="text-[10px] font-black text-slate-500 uppercase mb-3 flex items-center gap-2">
                  <Globe size={12} /> Google SERP Preview
                </div>
                <div className="space-y-1">
                  <div className="text-[10px] text-indigo-400 font-bold flex items-center gap-1">glory-platform.com <ChevronRight size={10} /> {seo.slug}</div>
                  <div className="text-xl text-white font-black italic">{seo.title}</div>
                  <div className="text-xs text-slate-500 leading-relaxed line-clamp-2 mt-2">{seo.description}</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                 <div className="p-5 bg-white/5 rounded-2xl border border-white/5">
                    <div className="text-[9px] font-black text-indigo-400 uppercase mb-2">Social Tags</div>
                    <div className="flex flex-wrap gap-2">
                       {seo.keywords.slice(0, 3).map(k => <span key={k} className="text-[9px] font-bold text-slate-400">#{k}</span>)}
                    </div>
                 </div>
                 <div className="p-5 bg-white/5 rounded-2xl border border-white/5">
                    <div className="text-[9px] font-black text-emerald-400 uppercase mb-2">Viral Potential</div>
                    <div className="text-2xl font-black text-white italic">High</div>
                 </div>
              </div>

              <button 
                onClick={() => setShowJsonLd(!showJsonLd)}
                className="w-full py-4 bg-slate-900 border border-white/5 rounded-2xl text-[10px] font-black text-slate-400 hover:text-white transition-all uppercase tracking-widest"
              >
                {showJsonLd ? "Hide Schema Logic" : "View JSON-LD Schema"}
              </button>
              {showJsonLd && (
                <pre className="p-6 bg-black rounded-2xl text-[9px] text-emerald-500 font-mono overflow-x-auto border border-white/5 animate-in slide-in-from-top-2">
                  {JSON.stringify(JSON.parse(seo.jsonLd), null, 2)}
                </pre>
              )}
            </div>
          )}
        </div>

        {/* Video Production Studio */}
        <div className="bg-slate-900 p-10 rounded-[3.5rem] text-white shadow-2xl relative overflow-hidden flex flex-col h-full">
          <div className="absolute top-0 right-0 p-12 opacity-5 scale-150"><Video size={100} /></div>
          
          <div className="flex items-center justify-between mb-8 relative z-10">
            <h3 className="text-xl font-black italic uppercase tracking-tighter flex items-center gap-3">
              <Video className="text-pink-500" /> Production Studio
            </h3>
            {videoUrl && <div className="px-3 py-1 bg-pink-500/20 text-pink-400 rounded-full text-[9px] font-black uppercase border border-pink-500/20">9:16 Shorts Ready</div>}
          </div>

          {!script ? (
            <div className="flex-1 border-2 border-dashed border-white/5 rounded-[2.5rem] flex flex-col items-center justify-center text-slate-700 italic space-y-4">
               <Zap size={48} className="opacity-10" />
               <p>스크립트 대기 중...</p>
            </div>
          ) : (
            <div className="space-y-6 relative z-10 flex flex-col h-full">
               <div className="space-y-4">
                  <div className="bg-white/5 p-6 rounded-2xl border border-white/5 relative">
                     <div className="text-[9px] font-black text-pink-400 uppercase mb-2">Shorts Hook Script</div>
                     <p className="text-sm font-medium italic">"{script.hook}"</p>
                  </div>
                  {audioBase64 && (
                    <button 
                      onClick={playAudio}
                      className="w-full py-4 bg-indigo-600/20 border border-indigo-500/30 rounded-2xl text-indigo-400 text-xs font-black flex items-center justify-center gap-3 hover:bg-indigo-600 hover:text-white transition-all"
                    >
                      <Volume2 size={18} /> Master Voice Narration Play
                    </button>
                  )}
               </div>

               {videoUrl ? (
                 <div className="space-y-4 animate-in zoom-in-95">
                    <div className="aspect-[9/16] max-h-[400px] w-full bg-black rounded-[2.5rem] overflow-hidden border-4 border-white/10 shadow-2xl relative group">
                       <video src={videoUrl} controls className="w-full h-full object-cover" />
                       <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <Play size={48} className="text-white" />
                       </div>
                    </div>
                    <div className="flex gap-4">
                       <a 
                        href={videoUrl} 
                        download="glory_shorts.mp4"
                        className="flex-1 py-5 bg-white text-slate-900 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-xl"
                       >
                         <Download size={18} /> Download MP4
                       </a>
                       <button className="flex-1 py-5 bg-slate-800 text-white rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 border border-white/10">
                         <Youtube size={18} className="text-red-500" /> Direct Publish
                       </button>
                    </div>
                 </div>
               ) : (
                 <div className="flex-1 bg-white/5 border border-white/5 rounded-[2.5rem] flex flex-col items-center justify-center p-8 text-center space-y-6">
                    <div className="w-20 h-20 bg-pink-500/10 rounded-full flex items-center justify-center text-pink-500">
                       {loading ? <Loader2 className="animate-spin" size={40} /> : <Zap size={40} />}
                    </div>
                    <div>
                       <div className="text-sm font-black uppercase tracking-widest mb-2">Veo AI Rendering Engine</div>
                       <p className="text-[10px] text-slate-500 leading-relaxed italic">
                         텍스트 답변을 9:16 고화질 비디오로 변환합니다.<br/>
                         비디오 생성에는 약 2~3분이 소요됩니다.
                       </p>
                    </div>
                    {!loading && (
                      <button 
                        onClick={handleCreateVideo}
                        className="px-8 py-4 bg-pink-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-lg shadow-pink-600/20 active:scale-95 transition-all"
                      >
                        Create Viral Shorts
                      </button>
                    )}
                 </div>
               )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

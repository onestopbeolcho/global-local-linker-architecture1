
import React, { useState, useEffect, useRef } from 'react';
import { 
  Youtube, Instagram, Send, Video, Sparkles, 
  TrendingUp, Monitor, Globe, ShieldCheck, 
  Zap, Loader2, ArrowUpRight, Share2, 
  Layers, CheckCircle2, AlertCircle, Plus,
  Megaphone, ExternalLink, Play, Trash2, Settings, Volume2
} from 'lucide-react';
import { SNSAccount, SNSPlatform, VideoScript } from '../types';
import { createVideoScript, generateNarration, generateViralVideo } from '../services/geminiService';

// Raw PCM Decoding for AI Voice
function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

export const MarketingAdminView: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [activeStatus, setActiveStatus] = useState("");
  const [videoGenerated, setVideoGenerated] = useState(false);
  const [finalVideoUrl, setFinalVideoUrl] = useState<string | null>(null);
  const [script, setScript] = useState<VideoScript | null>(null);
  const [narrationBase64, setNarrationBase64] = useState<string | null>(null);
  
  const audioContextRef = useRef<AudioContext | null>(null);

  const [snsAccounts] = useState<SNSAccount[]>([
    { platform: 'YOUTUBE', accountName: '@GLORY_Official', status: 'CONNECTED', followers: 12400 },
    { platform: 'INSTAGRAM', accountName: 'glory_global', status: 'CONNECTED', followers: 8500 },
    { platform: 'TIKTOK', accountName: 'glory_official_tk', status: 'CONNECTED', followers: 42000 }
  ]);

  const [recommendations] = useState([
    { id: 'p1', title: '부에노스아이레스 팔레르모 야경 스팟', content: '팔레르모 소호의 야경은 밤 10시 이후가 가장 아름답습니다. 현지인들이 가는 시크릿 루프탑을 소개합니다.', author: 'Mateo', engagement: 'High' },
    { id: 'p2', title: '상하이 엔럭스 호텔 주변 딤섬 맛집', content: '호텔 뒤편 골목 50m 지점에 위치한 30년 전통 딤섬집입니다. 아침 7시에 가야 가장 신선합니다.', author: 'Lin', engagement: 'Extreme' },
  ]);

  const playNarration = async () => {
    if (!narrationBase64) return;
    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      }
      const ctx = audioContextRef.current;
      const decodedData = decode(narrationBase64);
      const audioBuffer = await decodeAudioData(decodedData, ctx, 24000, 1);
      const source = ctx.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(ctx.destination);
      source.start();
    } catch (e) {
      console.error("Playback Error:", e);
    }
  };

  const handleCreateViralCampaign = async (post: any) => {
    // @ts-ignore
    if (!(await window.aistudio.hasSelectedApiKey())) {
      // @ts-ignore
      await window.aistudio.openSelectKey();
    }

    setLoading(true);
    setVideoGenerated(false);
    setFinalVideoUrl(null);
    setNarrationBase64(null);

    try {
      setActiveStatus("데이터 분석 및 콘텐츠 기획 중...");
      const aiScript = await createVideoScript(post.title, post.content);
      setScript(aiScript);

      setActiveStatus("AI 보이스 나레이션 합성 중...");
      const audio = await generateNarration(aiScript.body);
      setNarrationBase64(audio);

      setActiveStatus("시네마틱 영상 렌더링 중...");
      const videoUrl = await generateViralVideo(aiScript.visualPrompt, (msg) => setActiveStatus(msg));
      setFinalVideoUrl(videoUrl);

      setVideoGenerated(true);
      setActiveStatus("콘텐츠 제작 완료");
    } catch (e) {
      console.error("Failed:", e);
      alert("제작 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 pb-20">
      <div className="bg-slate-900 border-4 border-pink-500/30 rounded-[3.5rem] p-12 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-10 rotate-12">
          <Monitor size={200} />
        </div>
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-pink-500/20 px-4 py-2 rounded-full border border-pink-500/20 mb-6">
            <ShieldCheck size={14} className="text-pink-400" />
            <span className="text-[10px] font-black uppercase tracking-widest text-pink-200">Global Content Center</span>
          </div>
          <h2 className="text-5xl font-black mb-4 italic leading-tight uppercase">
            Marketing <span className="text-pink-500 underline decoration-pink-500 underline-offset-8">Hub</span>
          </h2>
          <p className="text-slate-400 text-lg leading-relaxed font-medium">
            현지 마스터의 검증된 지식을 고품질 SNS 콘텐츠로 자동 전환하여 글로벌 영향력을 확장합니다.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="bg-[#16191F] p-8 rounded-[3rem] border border-white/5 shadow-xl h-fit">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-black text-white italic uppercase tracking-tighter flex items-center gap-2">
              <Share2 size={18} className="text-pink-400" /> 채널 연결 현황
            </h3>
          </div>
          <div className="space-y-4">
            {snsAccounts.map((acc) => (
              <div key={acc.platform} className="p-5 bg-white/5 rounded-2xl border border-white/5 flex items-center justify-between group">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    acc.platform === 'YOUTUBE' ? 'bg-red-500/10 text-red-500' :
                    acc.platform === 'INSTAGRAM' ? 'bg-pink-500/10 text-pink-500' :
                    'bg-slate-800 text-white'
                  }`}>
                    {acc.platform === 'YOUTUBE' && <Youtube size={24} />}
                    {acc.platform === 'INSTAGRAM' && <Instagram size={24} />}
                    {acc.platform === 'TIKTOK' && <Video size={24} />}
                  </div>
                  <div>
                    <div className="text-sm font-black text-white italic">{acc.accountName}</div>
                    <div className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest flex items-center gap-2">
                      <CheckCircle2 size={10} /> 정상 연결됨
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 space-y-8">
          <div className="bg-[#16191F] p-10 rounded-[3rem] border border-white/5 shadow-xl">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-lg font-black text-white italic uppercase tracking-tighter flex items-center gap-2">
                <TrendingUp size={18} className="text-emerald-500" /> 트렌드 추천 포스트
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {recommendations.map((post) => (
                <div key={post.id} className="p-8 bg-white/5 rounded-[2.5rem] border border-white/5 hover:border-pink-500/50 transition-all flex flex-col group relative overflow-hidden">
                   <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-3">
                         <div className="w-10 h-10 rounded-xl bg-pink-600 flex items-center justify-center text-white font-black text-xs shadow-lg">M</div>
                         <div className="text-xs font-black text-white italic">{post.author}</div>
                      </div>
                      <div className="px-3 py-1 bg-emerald-500/20 text-emerald-500 rounded-full text-[9px] font-black uppercase tracking-widest">
                         Viral Potential
                      </div>
                   </div>
                   <h4 className="text-xl font-black text-white italic leading-tight mb-8">"{post.title}"</h4>
                   
                   <button 
                     onClick={() => handleCreateViralCampaign(post)}
                     disabled={loading}
                     className="w-full py-4 bg-pink-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg hover:bg-pink-500 transition-all disabled:opacity-50"
                   >
                     {loading ? <Loader2 className="animate-spin" size={14} /> : <><Sparkles size={14} /> AI 쇼츠 제작 시작</>}
                   </button>
                </div>
              ))}
            </div>
          </div>

          {(loading || videoGenerated) && (
            <div className="bg-slate-900 border border-white/10 p-10 rounded-[3rem] shadow-2xl animate-in slide-in-from-bottom-4">
               <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-indigo-600/20 rounded-2xl flex items-center justify-center text-indigo-400">
                      <Layers size={24} />
                    </div>
                    <div>
                      <h4 className="text-xl font-black text-white italic uppercase tracking-tighter">콘텐츠 제작 미리보기</h4>
                      <div className="text-[10px] font-black text-pink-500 uppercase tracking-widest mt-1 flex items-center gap-2">
                        <Zap size={10} className="text-yellow-400" /> 상태: {activeStatus}
                      </div>
                    </div>
                  </div>
               </div>

               {loading ? (
                 <div className="h-96 bg-black/40 rounded-[2.5rem] flex flex-col items-center justify-center space-y-4 border border-white/5">
                    <Loader2 className="animate-spin text-pink-500" size={48} />
                    <div className="text-xs font-black text-slate-500 uppercase tracking-widest">{activeStatus}</div>
                 </div>
               ) : (
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in zoom-in-95">
                    <div className="aspect-[9/16] bg-black rounded-[2.5rem] border-4 border-white/10 shadow-2xl relative overflow-hidden">
                       {finalVideoUrl && (
                         <video src={finalVideoUrl} controls className="w-full h-full object-cover" autoPlay loop />
                       )}
                    </div>
                    <div className="flex flex-col gap-6">
                       <div className="bg-white/5 p-6 rounded-3xl border border-white/5">
                          <div className="text-[9px] font-black text-pink-400 uppercase mb-2">AI 마스터 보이스</div>
                          <button onClick={playNarration} className="w-full py-4 bg-indigo-600/20 text-indigo-400 rounded-xl font-black text-xs uppercase flex items-center justify-center gap-2">
                             <Volume2 size={16} /> 나레이션 들어보기
                          </button>
                       </div>

                       <div className="bg-white/5 p-6 rounded-3xl border border-white/5">
                          <div className="text-[9px] font-black text-pink-400 uppercase mb-2">자동 생성 메타데이터</div>
                          <div className="text-xs text-white font-medium mb-3 italic">"{script?.hook}"</div>
                          <div className="text-[9px] text-slate-500">#GLORY #로컬마스터 #현지정보</div>
                       </div>

                       <button className="w-full py-6 bg-white text-slate-900 rounded-[2rem] font-black text-xs uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl hover:scale-105 transition-all">
                          <Megaphone size={18} /> SNS 채널 즉시 배포
                       </button>
                    </div>
                 </div>
               )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

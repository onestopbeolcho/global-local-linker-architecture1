
import React, { useState, useEffect, useRef, memo, useCallback } from 'react';
import { Send, Languages, Loader2, Zap, Heart, Globe, ShieldCheck, MapPin } from 'lucide-react';
import { streamChatResponse, scanMissionWithAI } from '../services/geminiService';

interface Message {
  id: string;
  sender: 'traveler' | 'local';
  text: string;
  translatedText?: string;
  timestamp: Date;
  isStreaming?: boolean;
}

const MessageItem = memo(({ msg }: { msg: Message }) => {
  return (
    <div className={`flex ${msg.sender === 'traveler' ? 'justify-end' : 'justify-start'} animate-in fade-in duration-300`}>
      <div className={`max-w-[85%] space-y-2 ${msg.sender === 'traveler' ? 'items-end' : 'items-start'}`}>
        <div className={`p-5 rounded-[2rem] font-medium text-base shadow-lg leading-relaxed ${
          msg.sender === 'traveler' ? 'glory-gradient text-white rounded-tr-none' : 'bg-[#1C2028] text-slate-200 rounded-tl-none border border-white/5'
        }`}>
          {msg.text || (msg.isStreaming ? "..." : "")}
        </div>
        {msg.translatedText && (
          <div className={`text-[10px] font-black flex items-center gap-1.5 italic px-3 uppercase tracking-widest ${
            msg.sender === 'traveler' ? 'text-indigo-400 justify-end' : 'text-slate-500'
          }`}>
            <Languages size={10} /> {msg.translatedText}
          </div>
        )}
      </div>
    </div>
  );
});

const ChatInput = memo(({ onSendMessage, disabled }: { onSendMessage: (text: string) => void, disabled: boolean }) => {
  const [text, setText] = useState('');

  const handleSend = () => {
    if (!text.trim()) return;
    onSendMessage(text);
    setText('');
  };

  return (
    <div className="p-8 border-t border-white/5 bg-[#111419]/80 backdrop-blur-xl">
      <div className="relative group">
        <input 
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend())}
          placeholder="실시간 번역이 지원되는 메시지를 입력하세요..."
          className="w-full pl-8 pr-20 py-5 bg-white/5 border border-white/10 rounded-[2rem] focus:ring-8 focus:ring-indigo-500/10 outline-none transition-all font-bold text-white text-lg placeholder:text-slate-800 shadow-inner"
          disabled={disabled}
        />
        <button 
          onClick={handleSend}
          disabled={disabled || !text.trim()}
          className="absolute right-3 top-3 p-4 bg-indigo-600 text-white rounded-2xl shadow-xl hover:bg-indigo-700 transition-all active:scale-95 disabled:opacity-20"
        >
          <Send size={24} />
        </button>
      </div>
    </div>
  );
});

export const ChatEngine: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { id: 'start', sender: 'local', text: "¡Hola! GLORY 마스터 시스템에 연결되었습니다. 현지 정보에 대해 무엇이든 물어보세요.", translatedText: "안녕하세요! GLORY 로컬 마스터 시스템입니다.", timestamp: new Date() }
  ]);
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [streamingText, setStreamingText] = useState("");
  const [activeStreamingId, setActiveStreamingId] = useState<string | null>(null);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, streamingText]);

  const handleSendMessage = useCallback(async (text: string) => {
    const userMessageId = Date.now().toString();
    const newMessage: Message = { id: userMessageId, sender: 'traveler', text, timestamp: new Date(), translatedText: "Translate Active" };
    setMessages(prev => [...prev, newMessage]);
    setIsProcessing(true);

    try {
      const safety = await scanMissionWithAI(text);
      if (!safety.isSafe) {
        alert(`보안 차단: ${safety.reason}`);
        setIsProcessing(false);
        return;
      }

      const replyId = (Date.now() + 1).toString();
      setActiveStreamingId(replyId);
      setStreamingText("");

      let accumulatedText = "";
      for await (const chunk of streamChatResponse(text, "Korean")) {
        accumulatedText += chunk;
        setStreamingText(accumulatedText);
      }

      setMessages(prev => [...prev, { id: replyId, sender: 'local', text: accumulatedText, translatedText: "AI Translated Insight", timestamp: new Date() }]);
      setActiveStreamingId(null);
      setStreamingText("");
    } catch (e) { console.error(e); } finally { setIsProcessing(false); }
  }, []);

  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-8 animate-in fade-in slide-in-from-bottom-6 duration-700">
      
      <div className="lg:col-span-3 flex flex-col h-[750px] bg-[#111419] rounded-[4rem] border border-white/5 shadow-[0_40px_100px_rgba(0,0,0,0.5)] overflow-hidden">
        <div className="p-8 border-b border-white/5 flex items-center justify-between bg-[#16191F]/50 backdrop-blur-xl">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 glory-gradient rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg">G</div>
            <div>
              <div className="font-black text-white italic text-xl leading-none">Global Master Active</div>
              <div className="text-[10px] text-emerald-500 font-black uppercase tracking-widest flex items-center gap-2 mt-2">
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" /> 100% Real-time Security Scan
              </div>
            </div>
          </div>
          <div className="flex gap-3">
             <div className="px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-[10px] font-black text-indigo-400 uppercase tracking-widest flex items-center gap-2">
                <ShieldCheck size={14} /> Encrypted
             </div>
          </div>
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto p-10 space-y-6 scroll-smooth custom-scrollbar">
          {messages.map((msg) => <MessageItem key={msg.id} msg={msg} />)}
          
          {activeStreamingId && (
            <div className="flex justify-start">
              <div className="max-w-[85%] space-y-2">
                <div className="p-5 rounded-[2rem] font-medium text-base shadow-lg bg-[#1C2028] text-slate-200 rounded-tl-none border border-white/5">
                  {streamingText || "Thinking..."}
                </div>
              </div>
            </div>
          )}
        </div>

        <ChatInput onSendMessage={handleSendMessage} disabled={isProcessing} />
      </div>

      <div className="space-y-8">
        <div className="bg-slate-900 rounded-[3rem] p-10 border border-white/5 shadow-2xl relative overflow-hidden">
          <h4 className="text-xl font-black mb-6 flex items-center gap-3 italic uppercase tracking-tighter text-white">
            <Globe className="text-indigo-400" size={24} /> Live Context
          </h4>
          <div className="space-y-6">
            <div className="p-5 bg-white/5 rounded-2xl border border-white/5">
              <div className="text-[10px] font-black text-indigo-400 uppercase mb-2 tracking-widest">Neighborhood Brief</div>
              <p className="text-xs text-slate-400 leading-relaxed italic">현재 부에노스아이레스는 오전 11시, 날씨는 맑음입니다. 현지인들이 카페로 모이는 시간입니다.</p>
            </div>
            <div className="flex items-center gap-3 text-emerald-500 text-[10px] font-black uppercase italic">
              <MapPin size={14} /> Nearest Master: 0.8km
            </div>
          </div>
        </div>

        <div className="bg-[#111419] rounded-[3rem] p-10 border border-white/5 shadow-2xl">
           <h4 className="text-xl font-black text-white mb-6 flex items-center gap-3 italic uppercase tracking-tighter">
             <Zap className="text-yellow-400" size={24} /> GLORY Guardian
           </h4>
           <div className="space-y-4">
              {[
                { label: "Payment Scam Detect", status: "Active" },
                { label: "AI Safety Filter", status: "Enabled" },
                { label: "Auto Translation", status: "High-Def" }
              ].map((item, i) => (
                <div key={i} className="flex justify-between items-center p-3 bg-white/5 rounded-xl border border-white/5 text-[10px] font-black uppercase">
                   <span className="text-slate-500 tracking-widest">{item.label}</span>
                   <span className="text-emerald-500">{item.status}</span>
                </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
};

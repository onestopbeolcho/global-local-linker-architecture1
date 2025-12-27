
import React, { useState, useEffect, useRef, memo, useCallback } from 'react';
import { Send, Languages, Loader2, Zap, Heart, Globe } from 'lucide-react';
import { streamChatResponse, scanMissionWithAI } from '../services/geminiService';

interface Message {
  id: string;
  sender: 'traveler' | 'local';
  text: string;
  translatedText?: string;
  timestamp: Date;
  isStreaming?: boolean;
}

/**
 * 1. 개별 메시지 컴포넌트 (메모이제이션)
 */
const MessageItem = memo(({ msg }: { msg: Message }) => {
  return (
    <div className={`flex ${msg.sender === 'traveler' ? 'justify-end' : 'justify-start'} animate-in fade-in duration-200`}>
      <div className={`max-w-[80%] space-y-1 ${msg.sender === 'traveler' ? 'items-end' : 'items-start'}`}>
        <div className={`p-4 rounded-3xl font-medium text-sm shadow-sm ${
          msg.sender === 'traveler' ? 'bg-indigo-600 text-white rounded-tr-none' : 'bg-slate-100 text-slate-800 rounded-tl-none'
        }`}>
          {msg.text || (msg.isStreaming ? "..." : "")}
        </div>
        {msg.translatedText && (
          <div className={`text-[10px] font-bold flex items-center gap-1 italic px-2 ${
            msg.sender === 'traveler' ? 'text-indigo-400 justify-end' : 'text-slate-400'
          }`}>
            <Languages size={10} /> {msg.translatedText}
          </div>
        )}
      </div>
    </div>
  );
});

/**
 * 2. 입력창 컴포넌트 (핵심 최적화: 타이핑 상태를 이곳에 고립시킴)
 * 이 컴포넌트에서 타자를 쳐도 부모인 ChatSimulator는 리렌더링되지 않습니다.
 */
const ChatInput = memo(({ onSendMessage, disabled }: { onSendMessage: (text: string) => void, disabled: boolean }) => {
  const [text, setText] = useState('');

  const handleSend = () => {
    if (!text.trim()) return;
    onSendMessage(text);
    setText(''); // 전송 후 로컬 상태 비우기
  };

  return (
    <div className="p-6 border-t border-slate-100 bg-white">
      <div className="relative">
        <input 
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
          placeholder="메시지를 입력하세요 (입력 지연 해결 완료)"
          className="w-full pl-6 pr-14 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all font-medium text-slate-800"
          disabled={disabled}
        />
        <button 
          onClick={handleSend}
          disabled={disabled || !text.trim()}
          className="absolute right-2 top-2 p-3 bg-indigo-600 text-white rounded-xl shadow-lg hover:bg-indigo-700 transition-all active:scale-95 disabled:opacity-30"
        >
          <Send size={18} />
        </button>
      </div>
    </div>
  );
});

export const ChatSimulator: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', sender: 'local', text: "¡Hola! Bienvenido a Buenos Aires. ¿En qué puedo ayudarte con la calle Caminito?", translatedText: "안녕하세요! 부에노스아이레스에 오신 것을 환영합니다. 카미니토 거리와 관련해 무엇을 도와드릴까요?", timestamp: new Date() }
  ]);
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [streamingText, setStreamingText] = useState("");
  const [activeStreamingId, setActiveStreamingId] = useState<string | null>(null);
  const [tipAmount, setTipAmount] = useState(5);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, streamingText]);

  // 메시지 전송 핸들러 (useCallback으로 최적화)
  const handleSendMessage = useCallback(async (text: string) => {
    const userMessageId = Date.now().toString();
    
    const newMessage: Message = {
      id: userMessageId,
      sender: 'traveler',
      text: text,
      timestamp: new Date(),
      translatedText: "번역 중..."
    };

    setMessages(prev => [...prev, newMessage]);
    setIsProcessing(true);

    try {
      // 보안 검사
      const safety = await scanMissionWithAI(text);
      if (!safety.isSafe) {
        alert(`보안 경고: ${safety.reason}`);
        setIsProcessing(false);
        return;
      }

      const localReplyId = (Date.now() + 1).toString();
      setActiveStreamingId(localReplyId);
      setStreamingText("");

      let accumulatedText = "";
      for await (const chunk of streamChatResponse(text, "Korean")) {
        accumulatedText += chunk;
        setStreamingText(accumulatedText);
      }

      const finalLocalReply: Message = {
        id: localReplyId,
        sender: 'local',
        text: accumulatedText,
        translatedText: "AI 실시간 가이드 답변",
        timestamp: new Date(),
        isStreaming: false
      };
      
      setMessages(prev => [...prev, finalLocalReply]);
      setActiveStreamingId(null);
      setStreamingText("");

    } catch (e) {
      console.error("Chat Error", e);
    } finally {
      setIsProcessing(false);
    }
  }, []);

  return (
    <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4">
      {/* Left: Chat Area */}
      <div className="lg:col-span-2 flex flex-col h-[600px] bg-white rounded-[2.5rem] border border-slate-200 shadow-2xl overflow-hidden">
        {/* Chat Header */}
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold">M</div>
            <div>
              <div className="font-black text-slate-900 leading-none">Mateo (Local Master)</div>
              <div className="text-[10px] text-emerald-500 font-bold flex items-center gap-1 mt-1">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" /> Verified Local • 1.2km away
              </div>
            </div>
          </div>
          <div className="flex gap-2 text-xs font-black text-indigo-500 bg-white px-3 py-1.5 rounded-full border border-slate-200">
            <Zap size={14} className="fill-indigo-500" /> STREAMING ACTIVE
          </div>
        </div>

        {/* Chat Messages */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4 scroll-smooth custom-scrollbar bg-white">
          {messages.map((msg) => (
            <MessageItem key={msg.id} msg={msg} />
          ))}
          
          {activeStreamingId && (
            <div className="flex justify-start animate-in fade-in">
              <div className="max-w-[80%] space-y-1">
                <div className="p-4 rounded-3xl font-medium text-sm shadow-sm bg-slate-100 text-slate-800 rounded-tl-none">
                  {streamingText || "..."}
                </div>
                <div className="text-[10px] font-bold flex items-center gap-1 italic px-2 text-indigo-400">
                   <Zap size={10} className="animate-pulse" /> AI Local Guide Streaming
                </div>
              </div>
            </div>
          )}

          {isProcessing && !activeStreamingId && (
            <div className="flex justify-start">
              <div className="bg-slate-50 text-slate-400 px-4 py-2 rounded-2xl text-[10px] font-bold flex items-center gap-2">
                <Loader2 size={12} className="animate-spin" /> 현지 파트너 분석 중...
              </div>
            </div>
          )}
        </div>

        {/* Optimized Chat Input */}
        <ChatInput onSendMessage={handleSendMessage} disabled={isProcessing} />
      </div>

      {/* Right Column (Sidebar) */}
      <div className="space-y-6">
        <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Globe size={80} />
          </div>
          <h4 className="text-lg font-black mb-4 flex items-center gap-2 italic">
            <Zap className="text-yellow-400" size={18} /> Cultural Insights
          </h4>
          <div className="space-y-4 relative z-10">
            <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
              <div className="text-[10px] font-black text-indigo-300 uppercase mb-1 tracking-widest">Tipping Culture</div>
              <p className="text-xs text-indigo-100 leading-relaxed">아르헨티나에서는 식당 팁으로 10%를 'Propina'라고 부르며 주는 것이 예의입니다.</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-xl">
          <h4 className="text-lg font-black text-slate-900 mb-6 flex items-center gap-2">
            <Heart className="text-red-500" size={18} /> Social Impact Preview
          </h4>
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-slate-500">감사의 팁 설정</span>
              <div className="flex items-center gap-3">
                <button onClick={() => setTipAmount(Math.max(1, tipAmount - 1))} className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center font-bold text-slate-600 hover:bg-slate-50">-</button>
                <span className="text-xl font-black text-slate-900">${tipAmount}</span>
                <button onClick={() => setTipAmount(tipAmount + 1)} className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center font-bold text-slate-600 hover:bg-slate-50">+</button>
              </div>
            </div>

            <div className="p-6 bg-emerald-50 rounded-3xl border border-emerald-100">
               <div className="text-[10px] font-black text-emerald-600 uppercase mb-2 tracking-widest">현지 가치 환산 (ARS)</div>
               <p className="text-sm text-emerald-800 leading-relaxed italic font-medium">
                 "이 ${tipAmount}는 마테오 가족에게 소중한 한 끼 식사가 됩니다."
               </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

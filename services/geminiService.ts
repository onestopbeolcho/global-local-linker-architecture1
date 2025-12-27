
import { GoogleGenAI, Type, GenerateContentResponse, Modality } from "@google/genai";
import { GuardianResult, LocationContext, SeoMetadata, VideoScript, MonetizationAnalysis } from "../types";

const FASTEST_MODEL = 'gemini-flash-lite-latest';
const FLASH_MODEL = 'gemini-3-flash-preview';
const VEO_MODEL = 'veo-3.1-fast-generate-preview';
const TTS_MODEL = 'gemini-2.5-flash-preview-tts';

// Initialize the GoogleGenAI client
const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Veo AI를 사용한 숏폼 비디오 생성
 */
export const generateViralVideo = async (prompt: string, onProgress: (status: string) => void) => {
  const ai = getAI();
  try {
    onProgress("Video Engine Initializing...");
    let operation = await ai.models.generateVideos({
      model: VEO_MODEL,
      prompt: `A professional cinematic short-form video for social media: ${prompt}. High quality, 1080p, dynamic camera work.`,
      config: {
        numberOfVideos: 1,
        resolution: '1080p',
        aspectRatio: '9:16'
      }
    });

    onProgress("Veo AI Rendering (This may take a few minutes)...");
    while (!operation.done) {
      await new Promise(resolve => setTimeout(resolve, 10000));
      operation = await ai.operations.getVideosOperation({ operation: operation });
    }

    const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
    return `${downloadLink}&key=${process.env.API_KEY}`;
  } catch (e) {
    console.error("Video Generation Failed:", e);
    throw e;
  }
};

/**
 * Gemini TTS를 사용한 나레이션 오디오 생성
 */
export const generateNarration = async (text: string): Promise<string> => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: TTS_MODEL,
      contents: [{ parts: [{ text: `Say professionally and clearly: ${text}` }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Puck' },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) throw new Error("No audio data");
    return base64Audio;
  } catch (e) {
    console.error("TTS Generation Failed:", e);
    throw e;
  }
};

/**
 * 마스터를 위한 실시간 로컬 전략 분석
 */
export const getMasterStrategy = async (lat: number, lng: number): Promise<{ 
  summary: string, 
  urgentMissions: number, 
  multiplier: number,
  advice: string 
}> => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: FASTEST_MODEL,
      contents: `You are the Master Operations Intelligence. 
      Analyze context at (${lat}, ${lng}). 
      Provide a short, high-energy strategic brief for a local master.
      Return JSON:
      - summary: Brief current status (e.g., "강남역 주변 활동 지수 급상승 중")
      - urgentMissions: Random number between 1-5 based on context
      - multiplier: Suggested reward multiplier (e.g., 1.2, 1.5)
      - advice: One sentence actionable advice.`,
      config: { responseMimeType: "application/json" }
    });
    return JSON.parse(response.text || "{}");
  } catch (e) {
    return { summary: "시스템 가동 중", urgentMissions: 2, multiplier: 1.0, advice: "주변 미션을 확인하고 활동을 시작하세요." };
  }
};

/**
 * 제출된 답변의 실전 퀄리티 및 보안 판정
 */
export const verifySubmission = async (missionTitle: string, submission: string): Promise<GuardianResult> => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: FLASH_MODEL,
      contents: `Mission: "${missionTitle}"\nMaster Submission: "${submission}"
      Evaluate for:
      1. Content Quality (Is it helpful?)
      2. Security (Scams, External links)
      3. Veracity (Does it sound local?)
      Return JSON with:
      - isSafe: boolean
      - score: number (0-100)
      - reason: string (in Korean)
      - detectedFlags: string[]
      - securityLevel: LOW/MEDIUM/HIGH/CRITICAL
      - operationalAction: APPROVE/FLAG/BLOCK`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            isSafe: { type: Type.BOOLEAN },
            score: { type: Type.NUMBER },
            reason: { type: Type.STRING },
            detectedFlags: { type: Type.ARRAY, items: { type: Type.STRING } },
            securityLevel: { type: Type.STRING },
            operationalAction: { type: Type.STRING }
          },
          required: ["isSafe", "score", "reason", "operationalAction"]
        }
      }
    });
    return JSON.parse(response.text || "{}");
  } catch (e) {
    return { isSafe: true, score: 90, reason: "수동 검토 필요", detectedFlags: [], securityLevel: 'LOW', operationalAction: 'FLAG' };
  }
};

/** 메시지 안전성 검사 */
export const scanMissionWithAI = async (message: string): Promise<GuardianResult> => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: FASTEST_MODEL,
      contents: `Analyze for safety: "${message}". Return JSON with isSafe, score, reason, detectedFlags, securityLevel.`,
      config: { 
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            isSafe: { type: Type.BOOLEAN },
            score: { type: Type.NUMBER },
            reason: { type: Type.STRING },
            detectedFlags: { type: Type.ARRAY, items: { type: Type.STRING } },
            securityLevel: { type: Type.STRING }
          }
        }
      }
    });
    return JSON.parse(response.text || "{}");
  } catch (e) {
    return { isSafe: true, score: 90, reason: "Fallback", detectedFlags: [], securityLevel: 'LOW' };
  }
};

/** 위치 컨텍스트 추출 */
export const extractLocationContext = async (query: string): Promise<LocationContext> => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: FASTEST_MODEL,
      contents: `Extract location and category from: "${query}". Return JSON.`,
      config: { 
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            extractedLocation: { type: Type.STRING },
            category: { type: Type.STRING },
            urgency: { type: Type.STRING },
            targetGroup: { type: Type.STRING }
          }
        }
      }
    });
    return JSON.parse(response.text || "{}") as LocationContext;
  } catch (e) {
    return { extractedLocation: "알 수 없는 위치", category: 'OTHER', urgency: 'LOW', targetGroup: 'GENERAL' };
  }
};

/** 임팩트 리포트 생성 */
export const generateDetailedImpactReport = async (amount: number, location: string) => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: FLASH_MODEL,
      contents: `Explain the value of $${amount} in ${location}. JSON with localValueExplanation, typicalItemPurchasable.`,
      config: { responseMimeType: "application/json" }
    });
    return JSON.parse(response.text || "{}");
  } catch (e) {
    return { localValueExplanation: "현지 경제에 기여합니다." };
  }
};

/** SEO 메타데이터 생성 */
export const generateSeoMetadata = async (q: string, a: string): Promise<SeoMetadata> => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: FLASH_MODEL,
      contents: `Generate SEO metadata for Q&A: Q: "${q}", A: "${a}". JSON with title, description, keywords (array), slug, jsonLd (string).`,
      config: { responseMimeType: "application/json" }
    });
    return JSON.parse(response.text || "{}");
  } catch (e) {
    return { title: "로컬 인사이트", description: "현지인의 생생한 정보", keywords: [], slug: "local-insight", jsonLd: "{}" };
  }
};

/** 비디오 스크립트 생성 */
export const createVideoScript = async (q: string, a: string): Promise<VideoScript> => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: FLASH_MODEL,
      contents: `Create a short-form video script for Q&A: Q: "${q}", A: "${a}". JSON with hook, visualPrompt, body.`,
      config: { responseMimeType: "application/json" }
    });
    return JSON.parse(response.text || "{}");
  } catch (e) {
    return { hook: "오늘의 로컬 팁!", visualPrompt: "현장 영상", body: "상세 내용" };
  }
};

/** 수익성 및 잠재력 분석 */
export const analyzeMonetizationPotential = async (q: string, a: string, stats: { views: number, tips: number }): Promise<MonetizationAnalysis> => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: FLASH_MODEL,
      contents: `Analyze viral potential for Q&A with views ${stats.views} and tips $${stats.tips}. JSON with viralPotential (0-100), estimatedAdRevenue (number), recommendation (PROCEED/HOLD).`,
      config: { responseMimeType: "application/json" }
    });
    return JSON.parse(response.text || "{}");
  } catch (e) {
    return { viralPotential: 50, estimatedAdRevenue: 10, recommendation: 'HOLD' };
  }
};

/** 채팅 스트리밍 응답 */
export async function* streamChatResponse(userMessage: string, targetLanguage: string) {
  const ai = getAI();
  try {
    const responseStream = await ai.models.generateContentStream({
      model: FLASH_MODEL,
      contents: `You are a local guide helper. Reply to "${userMessage}" in ${targetLanguage}.`,
    });

    for await (const chunk of responseStream) {
      if (chunk.text) {
        yield chunk.text;
      }
    }
  } catch (e) {
    yield "죄송합니다. 현재 응답을 생성할 수 없습니다.";
  }
}

/**
 * 사용자 온보딩을 위한 AI 프로필 생성
 */
export const generateAIBio = async (name: string, location: string, expertise: string[]): Promise<{ bio: string, seo: any }> => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: FLASH_MODEL,
      contents: `Generate a professional and welcoming local guide bio for ${name} living in ${location} with expertise in ${expertise.join(', ')}. 
      Also provide SEO metadata.
      Return JSON with:
      - bio: string (in Korean)
      - seo: object { title: string, description: string, slug: string }`,
      config: { responseMimeType: "application/json" }
    });
    return JSON.parse(response.text || "{}");
  } catch (e) {
    return { bio: "지식을 나누는 것을 좋아하는 마스터입니다.", seo: { title: name, description: location, slug: name.toLowerCase().replace(/\s+/g, '-') } };
  }
};

/**
 * 마스터를 위한 이미지 기반 로컬 인텔리전스 분석
 */
export const analyzeImageContent = async (base64Data: string): Promise<{ summary: string }> => {
  const ai = getAI();
  try {
    const base64 = base64Data.split(',')[1] || base64Data;
    const response = await ai.models.generateContent({
      model: FLASH_MODEL,
      contents: {
        parts: [
          { inlineData: { mimeType: 'image/jpeg', data: base64 } },
          { text: "Analyze this image for local intelligence. Provide a brief summary of what's happening (e.g., crowd levels, weather, specific landmarks). Return JSON with 'summary' field in Korean." }
        ]
      },
      config: { responseMimeType: "application/json" }
    });
    return JSON.parse(response.text || "{}");
  } catch (e) {
    return { summary: "이미지 분석 결과를 가져올 수 없습니다." };
  }
};

/**
 * 마스터 동기 부여를 위한 지역 기반 메시지 생성
 */
export const generateMasterMotivation = async (lat: number, lng: number): Promise<{ locationName: string, message: string, hotTopic: string }> => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: FASTEST_MODEL,
      contents: `You are a local community motivator. 
      Analyze coordinates (${lat}, ${lng}). 
      Provide a motivating message for a local master.
      Return JSON:
      - locationName: Name of the neighborhood
      - message: A short energetic motivation (in Korean)
      - hotTopic: A trending local topic based on location (in Korean)`,
      config: { responseMimeType: "application/json" }
    });
    return JSON.parse(response.text || "{}");
  } catch (e) {
    return { locationName: "주변 지역", message: "당신의 지식으로 누군가에게 도움을 주세요!", hotTopic: "점심 시간 맛집 문의" };
  }
};

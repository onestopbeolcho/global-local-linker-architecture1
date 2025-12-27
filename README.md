
# 🌍 Global Local-Linker: Architecture & Migration Dashboard

> **여행자와 현지인을 잇는 선한 영향력 기반의 글로벌 보상형 Q&A 플랫폼**

이 저장소는 'Global Local-Linker' 프로젝트의 **기술 설계도(Blueprint)**이며, 배포 가능한 수준의 PWA 프로토타입입니다.

---

## 🤖 Cursor AI: Flutter 마이그레이션 프롬프트 (Copy & Paste)

Cursor AI를 실행하고 아래 내용을 입력하여 Flutter 프로젝트를 생성하세요:

```text
이 프로젝트는 React PWA로 구현된 'Global Local-Linker'의 마스터 설계도입니다.
저장소의 전체 구조와 소스 코드를 분석하여, 동일한 UI와 비즈니스 로직을 가진 **Flutter 앱**을 개발해주세요.

### 핵심 요구사항:
1. **아키텍처**: `types.ts`와 `constants.tsx`에 정의된 데이터 모델과 Firebase/Firestore 스키마를 100% 준수할 것.
2. **보안 로직**: `MasterToolkit.tsx`에 구현된 '50km Haversine 지오펜싱'과 `geminiService.ts`의 'AI Guardian' 보안 필터를 Flutter 서비스 클래스로 이식할 것.
3. **결제**: `stripeService.ts`의 로직을 참고하여 Stripe Connect 연동을 위한 Cloud Functions 인터페이스를 설계할 것.
4. **UI/UX**: `App.tsx`의 다크 테마(Slate & Indigo)와 모바일 최적화된 컴포넌트 구성을 Flutter Widget으로 변환할 것.
5. **PWA -> Native**: 브라우저의 카메라/GPS 기능을 Flutter의 `camera`, `geolocator` 패키지로 대체할 것.

### 파일 참고 가이드:
- 데이터 명세: `constants.tsx` (Firestore & Storage Rules 포함)
- 비즈니스 로직: `services/` 폴더 내 모든 파일
- 컴포넌트 참조: `components/MasterToolkit.tsx` (핵심 기능), `components/OnboardingFlow.tsx` (신원 인증)
```

---

## 🚀 핵심 가치 (Core Values)
- **Trust**: GPS 기반 50km 지오펜싱을 통한 실제 현지인 인증.
- **Safety**: Gemini AI Guardian을 이용한 실시간 스팸 및 사기 차단.
- **Impact**: 팁의 가치를 현지 물가 기준으로 시각화하여 소셜 임팩트 전달.

## 🏗️ 기술 스택
- **Frontend**: Flutter / React (Prototype)
- **Backend**: Firebase (Auth, Firestore, Functions)
- **AI**: Google Gemini API (gemini-3-flash-preview)
- **Payment**: Stripe Connect

## 📂 실행 방법 (Local Prototype)
```bash
npm install
npm run dev
```

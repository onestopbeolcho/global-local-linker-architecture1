
const STORAGE_KEY = 'LOCAL_LINKER_STATE';
const USER_KEY = 'LOCAL_LINKER_USER';

export const saveState = (state: any) => {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem(STORAGE_KEY, serializedState);
  } catch (e) {
    console.error('Could not save state', e);
  }
};

export const loadState = () => {
  try {
    const serializedState = localStorage.getItem(STORAGE_KEY);
    if (serializedState === null) return undefined;
    return JSON.parse(serializedState);
  } catch (e) {
    return undefined;
  }
};

export const saveUser = (user: any) => {
  try {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  } catch (e) {
    console.error('Could not save user', e);
  }
};

export const loadUser = () => {
  try {
    const user = localStorage.getItem(USER_KEY);
    return user ? JSON.parse(user) : null;
  } catch (e) {
    return null;
  }
};

export const clearSession = () => {
  localStorage.removeItem(USER_KEY);
  localStorage.removeItem(STORAGE_KEY);
};

export const forceSaveCurrentState = (appData: any) => {
  saveState(appData);
};

/**
 * Generates a migration script for the production handover process.
 */
export const generateMigrationScript = (codes: { flutter: string, functions: string, security: string }) => {
  return `
#!/bin/bash
# Global Local-Linker Production Migration Script

echo "Starting migration..."

# 1. Create directory structure
mkdir -p lib/core/services
mkdir -p functions/src

# 2. Inject Flutter Logic (Multi-file bundle)
cat <<EOF > lib/core/services/migration_bundle.dart
${codes.flutter}
EOF

# 3. Inject Firebase Functions
cat <<EOF > functions/src/index.ts
${codes.functions}
EOF

# 4. Inject Security Rules
cat <<EOF > firestore.rules
${codes.security}
EOF

echo "Migration Successful. Please review the generated files in lib/core/services/ and firestore.rules"
  `.trim();
};

export const generateCursorRules = () => {
  return `
# Global Local-Linker Project Rules

- **AI 가디언 우선**: 모든 메시지 송수신 전 Gemini 가디언을 호출하여 스캔할 것.
- **실시간 위치 동기화**: 마스터 대시보드 진입 시 항상 최신 Lat/Lng를 획득할 것.
- **결제 보안**: 모든 Transaction은 10% 플랫폼 수수료 공제 로직을 포함해야 함.
- **언어**: UI는 다국어를 지원하되, 기본 응답은 Gemini 번역 엔진을 활용함.
`;
};

export const exportProjectToFile = () => {
  const state = localStorage.getItem(STORAGE_KEY);
  const dataToExport = state ? state : JSON.stringify({ backup_time: new Date().toISOString(), status: "initial" });
  const blob = new Blob([dataToExport], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `local-linker-backup-${new Date().toISOString().split('T')[0]}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  return true;
};

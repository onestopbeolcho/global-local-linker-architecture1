
import { 
  collection, 
  addDoc, 
  setDoc,
  getDoc,
  updateDoc, 
  doc, 
  onSnapshot, 
  query, 
  orderBy, 
  limit,
  serverTimestamp 
} from "firebase/firestore";
import { db } from "./firebase";

const MISSIONS_COLLECTION = "missions";
const USERS_COLLECTION = "users";

export const DataService = {
  isReady: () => {
    return !!db && !!db.app.options.projectId;
  },

  isCloudMode: () => {
    return !!db && !!db.app.options.projectId;
  },

  /**
   * 구글 로그인 시 사용자의 최신 정보를 Firestore 'users' 컬렉션에 동기화합니다.
   * 첫 로그인 시 자동으로 계정이 생성되는 효과를 가집니다.
   */
  syncUserProfile: async (user: any) => {
    if (!db) return null;
    try {
      const userRef = doc(db, USERS_COLLECTION, user.uid);
      const userSnap = await getDoc(userRef);
      
      const userData = {
        uid: user.uid,
        displayName: user.displayName,
        email: user.email,
        photoURL: user.photoURL,
        lastLogin: serverTimestamp(),
        // 기존 역할이 있으면 유지, 없으면 기본값 'MASTER' 부여
        role: userSnap.exists() ? (userSnap.data().role || 'MASTER') : (user.email === 'admin@glory.io' ? 'ADMIN' : 'MASTER')
      };

      await setDoc(userRef, userData, { merge: true });
      return userData;
    } catch (e) {
      console.error("[DataService] User Sync Failed:", e);
      return null;
    }
  },

  /**
   * 실시간 미션 피드 구독
   */
  subscribeMissions: (callback: (missions: any[]) => void) => {
    if (!db) {
      callback([]);
      return () => {};
    }

    try {
      const q = query(
        collection(db, MISSIONS_COLLECTION),
        orderBy("createdAt", "desc"),
        limit(50)
      );

      return onSnapshot(q, (snapshot) => {
        const missions = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
          time: doc.data().createdAt?.toDate().toLocaleTimeString() || "방금 전"
        }));
        callback(missions);
      }, (error) => {
        console.error("[DataService] Firestore Sync Error:", error);
        callback([]);
      });
    } catch (e) {
      return () => {};
    }
  },

  /**
   * 미션 생성 (실제 DB 저장)
   */
  addMission: async (mission: any) => {
    if (!db) throw new Error("Database link is missing.");

    try {
      const docRef = await addDoc(collection(db, MISSIONS_COLLECTION), {
        ...mission,
        createdAt: serverTimestamp(),
        status: 'OPEN'
      });
      console.log("[DataService] Mission Saved with ID:", docRef.id);
      return docRef.id;
    } catch (e) {
      console.error("[DataService] Failed to save mission:", e);
      throw e;
    }
  },

  updateMissionStatus: async (id: string, status: string) => {
    if (!db) return;
    try {
      const missionRef = doc(db, MISSIONS_COLLECTION, id);
      await updateDoc(missionRef, { 
        status,
        lastUpdated: serverTimestamp()
      });
    } catch (e) {
      console.error("[DataService] Mission Update Failed:", e);
    }
  }
};

import { create } from 'zustand';
import { ref, onValue, off, update } from 'firebase/database';
import { database } from '@/lib/firebase';
import { UserProfile } from '@/types/userProfile';
import { useXPNotifStore } from '@/lib/store/xpNotifStore';

interface UserProfileStore {
  profile: UserProfile | null;
  isLoading: boolean;
  listen: (uid: string) => () => void;
  stopListening: (uid: string) => void;
  syncSpin: (uid: string) => Promise<void>;
  addXP: (uid: string, points: number) => Promise<void>;
  setDisplayName: (uid: string, name: string) => Promise<void>;
}

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

function yesterdayStr() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

export const XP_REWARDS = {
  spin: 5,
  favorite: 2,
  letsGo: 10,
  review: 20,
  edit: 15,
  addOutlet: 30,
};

// Level 1 needs 20 XP, each level after needs 10 more, up to 100. No level costs
// more than the old flat 100, so existing users never drop a level.
export function levelProgress(xp: number) {
  let level = 1;
  let into = xp;
  let needed = 20;
  while (into >= needed) {
    into -= needed;
    level++;
    needed = Math.min(needed + 10, 100);
  }
  return { level, into, needed };
}

export function xpToLevel(xp: number) {
  return levelProgress(xp).level;
}

export const useUserProfileStore = create<UserProfileStore>((set, get) => ({
  profile: null,
  isLoading: false,

  listen: (uid: string) => {
    set({ isLoading: true });
    const profileRef = ref(database, `users/${uid}`);
    onValue(profileRef, (snapshot) => {
      const data = snapshot.val();
      set({
        profile: data
          ? { uid, xp: 0, ...data }
          : { uid, spinCount: 0, level: 1, streak: 0, lastSpinDate: '', xp: 0 },
        isLoading: false,
      });
    });
    return () => off(profileRef);
  },

  stopListening: (uid: string) => {
    off(ref(database, `users/${uid}`));
    set({ profile: null });
  },

  setDisplayName: async (uid: string, name: string) => {
    await update(ref(database, `users/${uid}`), { displayName: name.trim() || null });
  },

  addXP: async (uid: string, points: number) => {
    useXPNotifStore.getState().push(points);
    const { profile } = get();
    const newXp = (profile?.xp ?? 0) + points;
    const newLevel = xpToLevel(newXp);
    await update(ref(database, `users/${uid}`), { xp: newXp, level: newLevel });
  },

  syncSpin: async (uid: string) => {
    const { profile } = get();
    const today = todayStr();
    const yesterday = yesterdayStr();

    const prevStreak = profile?.streak || 0;
    const prevLast = profile?.lastSpinDate || '';
    const prevCount = profile?.spinCount || 0;
    const prevXp = profile?.xp ?? 0;

    const newCount = prevCount + 1;
    const newStreak =
      prevLast === today ? prevStreak :
      prevLast === yesterday ? prevStreak + 1 : 1;
    useXPNotifStore.getState().push(XP_REWARDS.spin);
    const newXp = prevXp + XP_REWARDS.spin;
    const newLevel = xpToLevel(newXp);

    await update(ref(database, `users/${uid}`), {
      spinCount: newCount,
      streak: newStreak,
      level: newLevel,
      lastSpinDate: today,
      xp: newXp,
    });
  },
}));

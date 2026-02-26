import { create } from 'zustand';

interface SettingsState {
  soundEnabled: boolean;
  hapticsEnabled: boolean;
  notificationsEnabled: boolean;
  reminderTime: string;
  showTimerInSession: boolean;
  toggleSound: () => void;
  toggleHaptics: () => void;
  toggleNotifications: () => void;
  setReminderTime: (time: string) => void;
}

export const useSettingsStore = create<SettingsState>((set) => ({
  soundEnabled: true,
  hapticsEnabled: true,
  notificationsEnabled: true,
  reminderTime: '09:00',
  showTimerInSession: true,
  toggleSound: () => set((s) => ({ soundEnabled: !s.soundEnabled })),
  toggleHaptics: () => set((s) => ({ hapticsEnabled: !s.hapticsEnabled })),
  toggleNotifications: () => set((s) => ({ notificationsEnabled: !s.notificationsEnabled })),
  setReminderTime: (time) => set({ reminderTime: time }),
}));

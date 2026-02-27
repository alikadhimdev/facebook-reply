import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface BotState {
  isActive: boolean;
  toggleBot: () => void;
  stats: {
    comments: number;
    messages: number;
    users: number;
    errors: number;
  };
}

export const useBotStore = create<BotState>()(
  persist(
    (set) => ({
      isActive: true,
      toggleBot: () => set((state) => ({ isActive: !state.isActive })),
      stats: {
        comments: 12450,
        messages: 8210,
        users: 4120,
        errors: 14
      }
    }),
    {
      name: 'bot-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

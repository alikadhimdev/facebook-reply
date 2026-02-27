import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export interface User {
  id: string;
  name: string;
  interactions: number;
  lastInteraction: string;
  status: 'active' | 'blocked';
}

interface UserState {
  users: User[];
  toggleUserStatus: (id: string) => void;
  deleteUser: (id: string) => void;
  addUser: (user: Omit<User, 'id' | 'interactions' | 'lastInteraction'>) => void;
}

const initialUsers: User[] = [
  { id: "102938", name: "أحمد علي", interactions: 45, lastInteraction: "منذ 10 دقائق", status: "active" },
  { id: "495822", name: "سارة محمود", interactions: 12, lastInteraction: "منذ ساعة", status: "active" },
  { id: "586930", name: "خالد بن الوليد", interactions: 89, lastInteraction: "منذ يومين", status: "blocked" },
  { id: "203948", name: "منى القحطاني", interactions: 2, lastInteraction: "منذ 5 دقائق", status: "active" },
  { id: "884920", name: "يا سين محمد", interactions: 156, lastInteraction: "الآن", status: "active" },
];

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      users: initialUsers,
      toggleUserStatus: (id) => set((state) => ({
        users: state.users.map((u) => 
          u.id === id ? { ...u, status: u.status === 'active' ? 'blocked' : 'active' } : u
        )
      })),
      deleteUser: (id) => set((state) => ({
        users: state.users.filter((u) => u.id !== id)
      })),
      addUser: (user) => set((state) => ({
        users: [
          ...state.users,
          { 
            ...user, 
            id: Math.floor(Math.random() * 900000 + 100000).toString(),
            interactions: 0,
            lastInteraction: "الآن"
          }
        ]
      })),
    }),
    {
      name: 'user-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

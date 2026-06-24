import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
}

interface AuthState {
  currentUser: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, phone: string, password: string) => Promise<boolean>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      currentUser: null,

      login: async (email, password) => {
        try {
          const res = await fetch("/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
          });
          if (!res.ok) return false;
          const user = await res.json();
          set({ currentUser: user });
          return true;
        } catch {
          return false;
        }
      },

      register: async (name, email, phone, password) => {
        try {
          const res = await fetch("/api/auth/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, phone, password }),
          });
          if (!res.ok) return false;
          const user = await res.json();
          set({ currentUser: user });
          return true;
        } catch {
          return false;
        }
      },

      logout: () => set({ currentUser: null }),
    }),
    {
      name: "sushi-mon-auth",
      partialize: (state) => ({ currentUser: state.currentUser }),
    }
  )
);

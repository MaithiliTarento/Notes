import { create } from "zustand";

import {
  getCurrentUser,
  logout as logoutApi,
} from "../../lib/api/authApi";

import type { User } from "./authTypes";

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;

  checkAuth: () => Promise<void>;
  setUser: (user: User) => void;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,

  checkAuth: async () => {
    try {
      const user = await getCurrentUser();

      set({
        user,
        isAuthenticated: true,
        isLoading: false,
      });
    } catch {
      set({
        user: null,
        isAuthenticated: false,
        isLoading: false,
      });
    }
  },

  setUser: (user) => {
    set({
      user,
      isAuthenticated: true,
    });
  },

  logout: async () => {
    try {
      await logoutApi();
    } finally {
      set({
        user: null,
        isAuthenticated: false,
      });
    }
  },
}));
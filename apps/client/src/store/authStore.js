import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useAuthStore = create(
  persist(
    (set) => ({
      /* ── State ──────────────────────────────────────── */
      member: null,
      token: null,
      isAuthenticated: false,
      hasRedBorder: false,

      /* ── Actions ────────────────────────────────────── */
      setAuth: (member, token) => {
        localStorage.setItem("temple-auth-token", token);
        set({
          member,
          token,
          isAuthenticated: true,
          hasRedBorder: Boolean(member?.hasRedBorder),
        });
      },

      logout: () => {
        localStorage.removeItem("temple-auth-token");
        set({ member: null, token: null, isAuthenticated: false, hasRedBorder: false });
      },

      updateMember: (updates) =>
        set((state) => ({
          member: state.member ? { ...state.member, ...updates } : null,
          hasRedBorder:
            updates.hasRedBorder !== undefined
              ? Boolean(updates.hasRedBorder)
              : state.hasRedBorder,
        })),
    }),
    {
      name: "temple-auth-storage",
      partialize: (state) => ({
        member: state.member,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
        hasRedBorder: state.hasRedBorder,
      }),
    }
  )
);

export default useAuthStore;

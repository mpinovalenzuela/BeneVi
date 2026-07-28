import { create } from 'zustand';
import { UserResponse, Rol } from '@benevi/shared-types';

interface AuthState {
  user: UserResponse | null;
  token: string | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  setAuth: (user: UserResponse, token: string) => void;
  logout: () => void;
  initAuth: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  isAdmin: false,

  setAuth: (user, token) => {
    localStorage.setItem('benevi_token', token);
    localStorage.setItem('benevi_user', JSON.stringify(user));
    set({
      user,
      token,
      isAuthenticated: true,
      isAdmin: user.rol === Rol.ADMINISTRADOR,
    });
  },

  logout: () => {
    localStorage.removeItem('benevi_token');
    localStorage.removeItem('benevi_user');
    set({
      user: null,
      token: null,
      isAuthenticated: false,
      isAdmin: false,
    });
  },

  initAuth: () => {
    const token = localStorage.getItem('benevi_token');
    const userJson = localStorage.getItem('benevi_user');
    if (token && userJson) {
      try {
        const user: UserResponse = JSON.parse(userJson);
        set({
          user,
          token,
          isAuthenticated: true,
          isAdmin: user.rol === Rol.ADMINISTRADOR,
        });
      } catch (e) {
        localStorage.removeItem('benevi_token');
        localStorage.removeItem('benevi_user');
      }
    }
  },
}));

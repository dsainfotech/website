import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import { store } from '../app/store';
import { baseApi } from '../services/baseApi';
import {
  apiRequest,
  getAuthToken,
  getFriendlyApiErrorMessage,
  setAuthToken,
} from '../lib/apiClient';

export interface AuthUser {
  id: string;
  email: string;
  displayName: string;
  role: 'admin' | 'editor';
  roleLabel: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  authReady: boolean;
  isAdmin: boolean;
  isBootstrappedAdmin: boolean;
  adminCheckLoading: boolean;
  authError: string | null;
  signInWithCredentials: (
    email: string,
    password: string,
    rememberMe?: boolean,
  ) => Promise<void>;
  signOutUser: () => Promise<void>;
  clearAuthError: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function normalizeUser(raw: {
  id: string;
  email: string;
  displayName: string;
  role: 'admin' | 'editor';
  roleLabel: string;
}): AuthUser {
  return raw;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [adminCheckLoading, setAdminCheckLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const restoreSession = async () => {
      const token = getAuthToken();
      if (!token) {
        if (active) {
          setUser(null);
          setAuthReady(true);
        }
        return;
      }

      setAdminCheckLoading(true);
      try {
        const res = await apiRequest<{
          user: {
            id: string;
            email: string;
            displayName: string;
            role: 'admin' | 'editor';
            roleLabel: string;
          };
        }>('/api/auth/me');
        if (active) {
          setUser(normalizeUser(res.user));
        }
      } catch {
        setAuthToken(null);
        if (active) {
          setUser(null);
        }
      } finally {
        if (active) {
          setAdminCheckLoading(false);
          setAuthReady(true);
        }
      }
    };

    void restoreSession();
    return () => {
      active = false;
    };
  }, []);

  const signInWithCredentials = useCallback(
    async (email: string, password: string, rememberMe = true) => {
      setAuthError(null);
      setAdminCheckLoading(true);
      try {
        const res = await apiRequest<{
          user: {
            id: string;
            email: string;
            displayName: string;
            role: 'admin' | 'editor';
            roleLabel: string;
          };
          token: string;
        }>('/api/auth/login', {
          method: 'POST',
          body: JSON.stringify({ email, password, rememberMe }),
        });
        setAuthToken(res.token);
        store.dispatch(baseApi.util.resetApiState());
        setUser(normalizeUser(res.user));
      } catch (error) {
        setAuthError(getFriendlyApiErrorMessage(error, 'admin'));
      } finally {
        setAdminCheckLoading(false);
        setAuthReady(true);
      }
    },
    [],
  );

  const signOutUser = useCallback(async () => {
    setAuthError(null);
    try {
      await apiRequest('/api/auth/logout', { method: 'POST' });
    } catch {
      // ignore network errors during logout
    } finally {
      setAuthToken(null);
      store.dispatch(baseApi.util.resetApiState());
      setUser(null);
    }
  }, []);

  const isAdmin = Boolean(user && (user.role === 'admin' || user.role === 'editor'));

  return (
    <AuthContext.Provider
      value={{
        user,
        authReady,
        isAdmin,
        isBootstrappedAdmin: user?.role === 'admin',
        adminCheckLoading,
        authError,
        signInWithCredentials,
        signOutUser,
        clearAuthError: () => setAuthError(null),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}

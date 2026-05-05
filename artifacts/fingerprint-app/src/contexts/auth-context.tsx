import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { getDeviceFingerprint } from "../hooks/use-fingerprint";

export interface VaultUser {
  username: string;
  fingerprintId: string;
  createdAt: string;
  lastLogin: string;
}

interface AuthContextType {
  user: VaultUser | null;
  isAuthenticated: boolean;
  login: (username?: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY = "vaultpass_user";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<VaultUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadUser = () => {
      const storedUser = localStorage.getItem(STORAGE_KEY);
      if (storedUser) {
        try {
          setUser(JSON.parse(storedUser));
        } catch (e) {
          console.error("Failed to parse stored user");
        }
      }
      setIsLoading(false);
    };
    loadUser();
  }, []);

  const login = async (username?: string): Promise<boolean> => {
    setIsLoading(true);
    try {
      const fingerprintId = await getDeviceFingerprint();
      const storedUserRaw = localStorage.getItem(STORAGE_KEY);
      
      if (username) {
        // Sign up
        const newUser: VaultUser = {
          username,
          fingerprintId,
          createdAt: new Date().toISOString(),
          lastLogin: new Date().toISOString(),
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
        setUser(newUser);
        setIsLoading(false);
        return true;
      } else {
        // Log in
        if (!storedUserRaw) {
          setIsLoading(false);
          return false;
        }
        
        const storedUser = JSON.parse(storedUserRaw) as VaultUser;
        if (storedUser.fingerprintId === fingerprintId) {
          storedUser.lastLogin = new Date().toISOString();
          localStorage.setItem(STORAGE_KEY, JSON.stringify(storedUser));
          setUser(storedUser);
          setIsLoading(false);
          return true;
        } else {
          setIsLoading(false);
          return false;
        }
      }
    } catch (e) {
      console.error(e);
      setIsLoading(false);
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        logout,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

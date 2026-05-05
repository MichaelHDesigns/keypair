import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import {
  generateKeypair,
  downloadKeypairFile,
  validateKeypairFile,
  type KeypairFile,
} from "@/lib/crypto";

export interface VaultUser {
  username: string;
  publicKey: JsonWebKey;
  createdAt: string;
  lastLogin: string;
}

interface AuthContextType {
  user: VaultUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  signup: (username: string) => Promise<void>;
  loginWithKeypair: (file: File) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const SESSION_KEY = "vaultpass_session";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<VaultUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Restore session from sessionStorage on mount (survives page refresh, not tab close)
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(SESSION_KEY);
      if (raw) {
        setUser(JSON.parse(raw) as VaultUser);
      }
    } catch {
      sessionStorage.removeItem(SESSION_KEY);
    }
    setIsLoading(false);
  }, []);

  const signup = async (username: string): Promise<void> => {
    setIsLoading(true);
    const keypairData: KeypairFile = await generateKeypair(username);
    downloadKeypairFile(keypairData);

    const newUser: VaultUser = {
      username: keypairData.username,
      publicKey: keypairData.publicKey,
      createdAt: keypairData.createdAt,
      lastLogin: keypairData.createdAt,
    };

    sessionStorage.setItem(SESSION_KEY, JSON.stringify(newUser));
    setUser(newUser);
    setIsLoading(false);
  };

  const loginWithKeypair = async (file: File): Promise<boolean> => {
    setIsLoading(true);
    try {
      const keypairData = await validateKeypairFile(file);

      const loggedInUser: VaultUser = {
        username: keypairData.username,
        publicKey: keypairData.publicKey,
        createdAt: keypairData.createdAt,
        lastLogin: new Date().toISOString(),
      };

      sessionStorage.setItem(SESSION_KEY, JSON.stringify(loggedInUser));
      setUser(loggedInUser);
      setIsLoading(false);
      return true;
    } catch {
      setIsLoading(false);
      return false;
    }
  };

  const logout = () => {
    sessionStorage.removeItem(SESSION_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        signup,
        loginWithKeypair,
        logout,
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

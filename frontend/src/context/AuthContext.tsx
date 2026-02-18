import { createContext, useContext, useMemo, useState } from "react";

type AuthContextValue = {
  token: string | null;
  setToken: (token: string | null) => void;
  signOut: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setTokenState] = useState<string | null>(
    localStorage.getItem("authToken")
  );

  const setToken = (nextToken: string | null) => {
    if (nextToken) {
      localStorage.setItem("authToken", nextToken);
    } else {
      localStorage.removeItem("authToken");
    }
    setTokenState(nextToken);
  };

  const value = useMemo<AuthContextValue>(
    () => ({
      token,
      setToken,
      signOut: () => {
        window.location.assign('/sign-in');
        setToken(null)
      }
    }),
    [token]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}

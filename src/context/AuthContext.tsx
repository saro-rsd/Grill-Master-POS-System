import { createContext } from "react";
import { useState } from "react";
import type { ReactNode } from "react";
import type { User } from "../types/User";
import { useUsers } from "../hooks/useUsers";
import { DEFAULT_PASSWORD } from "../util/constants";

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => User | null;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined,
);

export function AuthProvider({ children }: { children: ReactNode }) {
  const { users } = useUsers();
  const [user, setUser] = useState<User | null>(() => {
    const saved = sessionStorage.getItem("user");
    return saved ? (JSON.parse(saved) as User) : null;
  });

  const login = (username: string, password: string): User | null => {
    const foundUser = users.find((u) => u.username === username && u.active);

    if (foundUser && password === (foundUser.password ?? DEFAULT_PASSWORD)) {
      const sessionUser: User = {
        id: foundUser.id,
        name: foundUser.name,
        username: foundUser.username,
        role: foundUser.role,
        active: foundUser.active,
      };
      setUser(sessionUser);
      sessionStorage.setItem("user", JSON.stringify(sessionUser));
      return sessionUser;
    }
    return null;
  };

  const logout = () => {
    setUser(null);
    sessionStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

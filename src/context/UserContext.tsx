import { createContext } from "react";
import type { ReactNode } from "react";
import type { User } from "../types/User";
import { users as mockUsers } from "../data/users";
import { useLocalStorage } from "../hooks/useLocalStorage";

interface UserContextType {
  users: User[];
  addUser: (user: User) => void;
  updateUser: (id: string, changes: Partial<Omit<User, "id">>) => void;
}

export const UserContext = createContext<UserContextType | undefined>(
  undefined,
);

export function UserProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useLocalStorage<User[]>("users", mockUsers);

  const addUser = (user: User) => setUsers((prev) => [...prev, user]);

  const updateUser = (id: string, changes: Partial<Omit<User, "id">>) =>
    setUsers((prev) =>
      prev.map((user) => (user.id === id ? { ...user, ...changes } : user)),
    );

  return (
    <UserContext.Provider value={{ users, addUser, updateUser }}>
      {children}
    </UserContext.Provider>
  );
}

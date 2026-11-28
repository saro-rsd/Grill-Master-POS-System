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

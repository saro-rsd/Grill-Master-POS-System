import { useState } from "react";
import type { FormEvent } from "react";
import type { Role, User } from "../../types/User";

export type UserData = Pick<User, "name" | "username" | "role">;

interface UserFormProps {
  initial?: User;
  takenUsernames: string[];
  lockRole?: boolean;
  onSave: (data: UserData) => void;
  onCancel: () => void;
}

const inputClass =
  "w-full rounded-lg border border-line bg-card px-3 py-2 outline-none transition placeholder:text-gray-500 focus:border-gold focus:ring-2 focus:ring-gold/30";

  
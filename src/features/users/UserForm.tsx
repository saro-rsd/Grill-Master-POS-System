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

export default function UserForm({
  initial,
  takenUsernames,
  lockRole = false,
  onSave,
  onCancel,
}: UserFormProps) {
  const [name, setName] = useState(initial?.name ?? "");
  const [username, setUsername] = useState(initial?.username ?? "");
  const [role, setRole] = useState<Role>(initial?.role ?? "cashier");
  const [error, setError] = useState("");

  const validate = (): string => {
    const cleanUsername = username.trim().toLowerCase();

    if (name.trim().length < 3) return "Name must be at least 3 characters";
    if (!/^[a-z0-9._]{3,}$/.test(cleanUsername))
      return "Username: 3+ letters, numbers, dot or underscore (no spaces)";
    if (takenUsernames.includes(cleanUsername))
      return "That username is already used";
    return "";
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const message = validate();
    setError(message);
    if (message) return;

    onSave({
      name: name.trim(),
      username: username.trim().toLowerCase(),
      role,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-1">
        <label htmlFor="u-name" className="text-gray-400">
          Full name
        </label>
        <input
          id="u-name"
          autoFocus
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={inputClass}
        />
      </div>

      <div className="space-y-1">
        <label htmlFor="u-username" className="text-gray-400">
          Username
        </label>
        <input
          id="u-username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className={inputClass}
        />
      </div>

      <div className="space-y-1">
        <label htmlFor="u-role" className="text-gray-400">
          Role
        </label>
        <select
          id="u-role"
          value={role}
          disabled={lockRole}
          onChange={(e) => setRole(e.target.value as Role)}
          className={`${inputClass} capitalize disabled:opacity-50`}
        >
          <option value="cashier">cashier</option>
          <option value="admin">admin</option>
        </select>
        {lockRole && (
          <p className="text-xs text-gray-500">
            You can't change your own role.
          </p>
        )}
      </div>

      {!initial && (
        <p className="text-sm text-gray-500">
          New users sign in with the default password 1234.
        </p>
      )}

      {error && <p className="text-sm text-red-400">{error}</p>}

      <div className="flex gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 rounded-lg border border-line py-3 font-display text-lg font-semibold transition-colors hover:bg-raised"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="flex-1 rounded-lg bg-gold py-3 font-display text-lg font-semibold text-black transition hover:bg-gold-dark"
        >
          {initial ? "Save changes" : "Add user"}
        </button>
      </div>
    </form>
  );
}

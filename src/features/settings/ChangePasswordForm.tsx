import { useState } from "react";
import type { FormEvent } from "react";
import { KeyRound } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import { useUsers } from "../../hooks/useUsers";
import { DEFAULT_PASSWORD } from "../../util/constants";
import Panel from "../dashboard/Panel";

const inputClass =
  "w-full rounded-lg border border-line bg-raised px-3 py-2 outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/30";

export default function ChangePasswordForm() {
  const { user } = useAuth();
  const { users, updateUser } = useUsers();

  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setDone(false);

    
    const account = users.find((u) => u.id === user?.id);
    if (!account) return;

    if (current !== (account.password ?? DEFAULT_PASSWORD)) {
      setError("Current password is wrong");
      return;
    }
    if (next.length < 4) {
      setError("New password must be at least 4 characters");
      return;
    }
    if (next !== confirm) {
      setError("New passwords don't match");
      return;
    }

    updateUser(account.id, { password: next });
    setCurrent("");
    setNext("");
    setConfirm("");
    setError("");
    setDone(true);
  };

  return (
    <Panel title="Change Password" icon={KeyRound}>
      <form onSubmit={handleSubmit} className="max-w-sm space-y-4">
        <div className="space-y-1">
          <label htmlFor="pw-current" className="text-gray-400">
            Current password
          </label>
          <input
            id="pw-current"
            type="password"
            value={current}
            onChange={(e) => setCurrent(e.target.value)}
            className={inputClass}
          />
        </div>

        <div className="space-y-1">
          <label htmlFor="pw-new" className="text-gray-400">
            New password
          </label>
          <input
            id="pw-new"
            type="password"
            value={next}
            onChange={(e) => setNext(e.target.value)}
            className={inputClass}
          />
        </div>

        <div className="space-y-1">
          <label htmlFor="pw-confirm" className="text-gray-400">
            Confirm new password
          </label>
          <input
            id="pw-confirm"
            type="password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            className={inputClass}
          />
        </div>

        {error && <p className="text-sm text-red-400">{error}</p>}
        {done && <p className="text-sm text-green-400">Password changed</p>}

        <button
          type="submit"
          className="rounded-lg bg-gold px-6 py-2.5 font-semibold text-black transition hover:bg-gold-dark"
        >
          Change password
        </button>
      </form>
    </Panel>
  );
}
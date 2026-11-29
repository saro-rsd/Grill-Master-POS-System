import { useState } from "react";
import { Pencil, Plus } from "lucide-react";
import Modal from "../../components/Modal";
import UserForm from "../../features/users/UserForm";
import type { UserData } from "../../features/users/UserForm";
import { useAuth } from "../../hooks/useAuth";
import { useUsers } from "../../hooks/useUsers";
import type { User } from "../../types/User";

export default function UserManagement() {
  const { user: me } = useAuth();
  const { users, addUser, updateUser } = useUsers();

  const [adding, setAdding] = useState(false);
  const [editing, setEditing] = useState<User | null>(null);

  const takenUsernames = (ignoreId?: string) =>
    users.filter((u) => u.id !== ignoreId).map((u) => u.username.toLowerCase());

  const handleAdd = (data: UserData) => {
    addUser({ id: `u${Date.now()}`, active: true, ...data });
    setAdding(false);
  };

  const handleEdit = (data: UserData) => {
    if (!editing) return;
    updateUser(editing.id, data);
    setEditing(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-3xl font-bold tracking-wide">Users</h1>
        <button
          onClick={() => setAdding(true)}
          className="flex items-center gap-2 rounded-lg bg-gold px-5 py-2.5 font-semibold text-black transition hover:bg-gold-dark"
        >
          <Plus size={18} />
          Add user
        </button>
      </div>

      <div className="overflow-x-auto rounded-xl border border-line bg-card">
        <table className="w-full text-left text-sm">
          <thead className="text-gray-400">
            <tr className="border-b border-line">
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Username</th>
              <th className="px-4 py-3 font-medium">Role</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => {
              const isMe = u.id === me?.id;

              return (
                <tr
                  key={u.id}
                  className="border-b border-line/60 last:border-0"
                >
                  <td className="px-4 py-3 font-semibold">
                    {u.name}
                    {isMe && (
                      <span className="ml-2 text-xs font-normal text-gray-500">
                        (you)
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-gray-300">{u.username}</td>
                  <td className="px-4 py-3 capitalize">{u.role}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        u.active
                          ? "bg-green-500/15 text-green-400"
                          : "bg-red-500/15 text-red-400"
                      }`}
                    >
                      {u.active ? "Active" : "Disabled"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => setEditing(u)}
                        aria-label={`Edit ${u.name}`}
                        className="rounded-lg border border-line p-2 transition-colors hover:border-gold hover:text-gold"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        onClick={() => updateUser(u.id, { active: !u.active })}
                        disabled={isMe}
                        title={isMe ? "You can't disable yourself" : undefined}
                        className="rounded-lg border border-line px-3 py-1.5 text-xs font-semibold transition-colors hover:bg-raised disabled:opacity-40"
                      >
                        {u.active ? "Disable" : "Enable"}
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {adding && (
        <Modal isOpen onClose={() => setAdding(false)} title="Add user">
          <UserForm
            takenUsernames={takenUsernames()}
            onSave={handleAdd}
            onCancel={() => setAdding(false)}
          />
        </Modal>
      )}

      {editing && (
        <Modal isOpen onClose={() => setEditing(null)} title="Edit user">
          <UserForm
            key={editing.id}
            initial={editing}
            lockRole={editing.id === me?.id}
            takenUsernames={takenUsernames(editing.id)}
            onSave={handleEdit}
            onCancel={() => setEditing(null)}
          />
        </Modal>
      )}
    </div>
  );
}
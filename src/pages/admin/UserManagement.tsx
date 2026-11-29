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
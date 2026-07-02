import { useState } from "react";
import UserForm from "./components/Form/UserForm";
import UserTable from "./components/Table/UserTable";

import { User } from "./components/types/user";
import useUserTable from "./components/Hooks/userUserTable";
import { ConfirmDialog, Header } from "../../components";

const UserRegistrationPage = () => {
  const { filteredUsers, addUser, updateUser, deleteUser } = useUserTable();

  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleSave = (user: User) => {
    if (editingUser) {
      updateUser(user);
    } else {
      addUser(user);
    }
    setEditingUser(null);
  };

  const confirmDelete = () => {
    if (deleteId) {
      deleteUser(deleteId);
    }
    setDeleteId(null);
  };

  return (
    <div className="min-h-screen bg-[#c7cdf0] pb-10">
      <div className="mx-auto max-w-6xl px-4 pt-6">
        <Header />

        <div className="mt-4 space-y-6">
          <UserForm
            onSave={handleSave}
            editingUser={editingUser}
            onCancelEdit={() => setEditingUser(null)}
          />

          <UserTable
            users={filteredUsers}
            onEdit={setEditingUser}
            onDelete={setDeleteId}
          />
        </div>
      </div>

      <ConfirmDialog
        open={!!deleteId}
        title="Delete User"
        message="Are you sure you want to delete this record?"
        onYes={confirmDelete}
        onNo={() => setDeleteId(null)}
      />
    </div>
  );
};

export default UserRegistrationPage;
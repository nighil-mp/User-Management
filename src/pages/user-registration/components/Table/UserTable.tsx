import { useMemo, useState } from "react";
import { Search, ArrowUpDown, Pencil, Trash2 } from "lucide-react";
import { User } from "../types/user";
import { ConfirmDialog } from "../../../../components";

interface UserTableProps {
  users: User[];
  onEdit: (user: User) => void;
  onDelete: (id: string) => void;
}

const UserTable = ({ users, onEdit, onDelete }: UserTableProps) => {
  const [search, setSearch] = useState("");
  const [sortAsc, setSortAsc] = useState(true);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  const filteredUsers = useMemo(() => {
    const filtered = users.filter((user) =>
      `${user.firstName} ${user.lastName}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );

    filtered.sort((a, b) =>
      sortAsc
        ? a.firstName.localeCompare(b.firstName)
        : b.firstName.localeCompare(a.firstName)
    );

    return filtered;
  }, [users, search, sortAsc]);

  const handleDeleteClick = (id: string) => {
    setPendingDeleteId(id);
    setShowDeleteConfirm(true);
  };

  const confirmDelete = () => {
    if (pendingDeleteId) {
      onDelete(pendingDeleteId);
    }
    setShowDeleteConfirm(false);
    setPendingDeleteId(null);
  };

  const cancelDelete = () => {
    setShowDeleteConfirm(false);
    setPendingDeleteId(null);
  };

  return (
    <div className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
      {/* Search + Sort */}
      <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:w-72">
          <Search
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            placeholder="Search User..."
            className="w-full rounded-full border border-slate-200 bg-slate-50 py-2 pl-9 pr-4 text-sm outline-none focus:border-indigo-500 focus:bg-white"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <button
          onClick={() => setSortAsc(!sortAsc)}
          className="flex items-center gap-2 rounded-full bg-indigo-500 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
        >
          <ArrowUpDown size={14} />
          {sortAsc ? "Sort A-Z" : "Sort Z-A"}
        </button>
      </div>

     
      <div className="scrollbar-hide overflow-x-auto rounded-xl">
        <table className="w-full min-w-[600px] table-fixed border-separate border-spacing-0 text-sm">
          <colgroup>
            <col className="w-[18%]" />
            <col className="w-[20%]" />
            <col className="w-[20%]" />
            <col className="w-[20%]" />
            <col className="w-[22%]" />
          </colgroup>

          <thead>
            <tr className="bg-indigo-500 text-white">
              <th className="truncate rounded-tl-xl px-3 py-3 text-left font-semibold">User ID</th>
              <th className="truncate px-3 py-3 text-left font-semibold">First Name</th>
              <th className="truncate px-3 py-3 text-left font-semibold">Last Name</th>
              <th className="truncate px-3 py-3 text-left font-semibold">Date of Birth</th>
              <th className="truncate rounded-tr-xl px-3 py-3 text-left font-semibold">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredUsers.length > 0 ? (
              filteredUsers.map((user, idx) => (
                <tr
                  key={user.id}
                  className={`${
                    idx % 2 === 0 ? "bg-white" : "bg-slate-50"
                  } transition hover:bg-indigo-50`}
                >
                  <td className="truncate px-3 py-3 text-left text-slate-700">{user.id}</td>
                  <td className="truncate px-3 py-3 text-left font-medium text-slate-800">
                    {user.firstName}
                  </td>
                  <td className="truncate px-3 py-3 text-left text-slate-700">{user.lastName}</td>
                  <td className="truncate px-3 py-3 text-left text-slate-700">{user.dob}</td>
                  <td className="px-3 py-3 text-left">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onEdit(user)}
                        className="flex items-center justify-center rounded-full bg-indigo-100 p-2 text-indigo-700 transition hover:bg-indigo-200"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        onClick={() => handleDeleteClick(user.id)}
                        className="flex items-center justify-center rounded-full bg-red-100 p-2 text-red-600 transition hover:bg-red-200"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="py-8 text-center text-slate-400">
                  No Users Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <ConfirmDialog
        open={showDeleteConfirm}
        title="Delete User"
        message="Are you sure you want to delete this record? This action cannot be undone."
        onYes={confirmDelete}
        onNo={cancelDelete}
      />
    </div>
  );
};

export default UserTable;
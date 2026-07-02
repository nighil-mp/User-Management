import { useMemo, useState } from "react";
import { User } from "../types/user";

const useUserTable = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState("");
  const [sortAsc, setSortAsc] = useState(true);

  const addUser = (user: User) => {
    setUsers((prev) => [...prev, user]);
  };

  const updateUser = (updatedUser: User) => {
    setUsers((prev) =>
      prev.map((user) =>
        user.id === updatedUser.id ? updatedUser : user
      )
    );
  };

  const deleteUser = (id: string) => {
    setUsers((prev) => prev.filter((user) => user.id !== id));
  };

  const getUser = (id: string) => {
    return users.find((user) => user.id === id);
  };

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

  const toggleSort = () => {
    setSortAsc((prev) => !prev);
  };

  return {
    users,
    filteredUsers,

    search,
    setSearch,

    sortAsc,
    toggleSort,

    addUser,
    updateUser,
    deleteUser,
    getUser,
  };
};

export default useUserTable;
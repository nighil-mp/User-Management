import React from "react";

const Header = () => {
  return (
    <header className="header flex items-center justify-between px-6 py-4 text-indigo-500">
      <h2 className="text-xl font-bold text-indigo-500">User Management</h2>

      <div className="text-sm font-medium">
        {new Date().toLocaleDateString()}
      </div>
    </header>
  );
};

export default Header;
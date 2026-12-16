import { NavLink, useNavigate } from "react-router-dom";
import {
  Notebook,
  Folder,
  Trash2,
  LogOut,
  CircleUserRound,
} from "lucide-react";

import { useAuthStore } from "../features/auth/authStore";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

function Sidebar({ isOpen, onClose }: SidebarProps) {
  const navigate = useNavigate();

  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  async function handleLogout() {
    await logout();
    navigate("/login");
  }

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-40 flex  min-h-screen w-64 flex-col border-r border-gray-200 bg-white px-4 py-6 transition-transform duration-300 md:static md:z-auto md:translate-x-0 ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      {/* Logo */}
      <div className="mb-8 px-3">
        <h1 className="text-2xl font-bold text-emerald-600">
          RECALL
        </h1>

        <p className="mt-1 text-xs text-gray-500">
          Organize your thoughts
        </p>
      </div>

      {/* Mobile close button */}
      <button
        type="button"
        onClick={onClose}
        className="mb-4 self-end rounded-lg p-2 text-gray-500 hover:bg-gray-100 md:hidden"
      >
        ✕
      </button>

      {/* Navigation */}
      <nav className="flex flex-1 flex-col gap-2">

        {/* All Notes */}
        <NavLink
          to="/notes"
          end
          onClick={onClose}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
              isActive
                ? "bg-emerald-50 text-emerald-700"
                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
            }`
          }
        >
          <Notebook className="h-5 w-5" />

          <span>All Notes</span>
        </NavLink>

        {/* Categories & Tags */}
        <NavLink
          to="/manage"
          onClick={onClose}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
              isActive
                ? "bg-emerald-50 text-emerald-700"
                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
            }`
          }
        >
          <Folder className="h-5 w-5" />

          <span>Categories & Tags</span>
        </NavLink>

        {/* Trash */}
        <NavLink
          to="/notes/trash"
          onClick={onClose}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
              isActive
                ? "bg-emerald-50 text-emerald-700"
                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
            }`
          }
        >
          <Trash2 className="h-5 w-5" />

          <span>Trash</span>
        </NavLink>
      </nav>

      {/* Logged-in User */}
      <div className="mb-3 flex items-center gap-3 rounded-lg border border-gray-100 bg-gray-50 px-3 py-3">
        {/* Profile icon */}
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-100">
          <CircleUserRound className="h-5 w-5 text-emerald-600" />
        </div>

        {/* User information */}
        <div className="min-w-0">
          <p className="text-xs font-medium text-gray-500">
            Signed in as
          </p>

          <p className="truncate text-sm font-medium text-gray-900">
            {user?.email ?? "User"}
          </p>
        </div>
      </div>

      {/* Logout */}
      <button
        type="button"
        onClick={handleLogout}
        className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-red-50 hover:text-red-600"
      >
        <LogOut className="h-5 w-5" />

        <span>Logout</span>
      </button>
    </aside>
  );
}

export default Sidebar;
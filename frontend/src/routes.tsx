import { Routes, Route, Navigate } from "react-router-dom";

import LoginPage from "./features/auth/pages/LoginPage";
import RegisterPage from "./features/auth/pages/RegisterPage";
import ProtectedRoute from "./features/auth/components/ProtectedRoute";

import NotesPage from "./features/notes/pages/NotesPage";
import NotesEditorPage from "./features/notes/pages/NotesEditorPage";

import ManagePage from "./pages/ManagePage";

import AppLayout from "./layouts/AppLayout";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Root redirect */}
      <Route path="/" element={<Navigate to="/notes" replace />} />

      {/* Public routes */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Protected routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/notes" element={<NotesPage />} />
          <Route path="/notes/trash" element={<NotesPage />} />
          <Route path="/notes/new" element={<NotesEditorPage />} />
          <Route path="/notes/:noteId/edit" element={<NotesEditorPage />} />
          <Route path="/manage" element={<ManagePage />} />
        </Route>
      </Route>

      {/* Anything else */}
      <Route path="*" element={<Navigate to="/notes" replace />} />
    </Routes>
  );
}
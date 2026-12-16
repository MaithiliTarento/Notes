import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import {
  getNotes,
  getTrash,
  deleteNote,
  restoreNote,
  deleteNotePermanently,
} from "../../../lib/api/notesApi";
import { getCategories } from "../../../lib/api/categoriesApi";
import { getTags } from "../../../lib/api/tagsApi";

import type { Note } from "../notesTypes";
import type { Category } from "../../categories/categoriesTypes";
import type { Tag } from "../../tags/tagsTypes";

import NoteList from "../components/NoteList";
import NoteFilters from "../components/NoteFilters";
import TrashNoteCard from "../components/TrashNoteCard";
import NotesModals from "./NotesModal";

import Spinner from "../../../components/Spinner";
import EmptyState from "../../../components/EmptyState";
import Button from "../../../components/Button";

function NotesPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const isTrash = location.pathname === "/notes/trash";

  // ==============================
  // Notes
  // ==============================

  const [notes, setNotes] = useState<Note[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  // ==============================
  // Search + filters
  // ==============================

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [categoryId, setCategoryId] = useState<string | null>(null);

  const [tagId, setTagId] = useState<string | null>(null);

  // ==============================
  // Categories + Tags
  // ==============================

  const [categories, setCategories] = useState<Category[]>([]);

  const [tags, setTags] = useState<Tag[]>([]);

  // ==============================
  // Delete
  // ==============================

  const [deleteNoteId, setDeleteNoteId] = useState<string | null>(null);
  const [deleteForeverNoteId, setDeleteForeverNoteId] = useState<string | null>(
    null,
  );

  // ==============================
  // Loading + error
  // ==============================

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  // ==========================================
  // To add greeting function
  // ==========================================

  function getGreeting() {
    const hour = new Date().getHours();

    if (hour < 12) {
      return "Good morning";
    }

    if (hour < 18) {
      return "Good afternoon";
    }

    return "Good evening";
  }

  // ==========================================
  // 1. Load categories and tags
  // ==========================================

  useEffect(() => {
    async function loadFilterOptions() {
      try {
        const [categoriesData, tagsData] = await Promise.all([
          getCategories(),
          getTags(),
        ]);

        setCategories(categoriesData);
        setTags(tagsData);
      } catch (error) {
        if (error instanceof Error) {
          setError(error.message);
        } else {
          setError("Failed to load categories and tags.");
        }
      }
    }

    loadFilterOptions();
  }, []);

  // ==========================================
  // 2. Load notes
  // ==========================================
  useEffect(() => {
    async function loadNotes() {
      try {
        setError("");

        if (isTrash) {
          const data = await getTrash();
          setNotes(data);
        } else {
          const data = await getNotes({
            categoryId: categoryId ?? undefined,
            tagId: tagId ?? undefined,
            search: debouncedSearch.trim() || undefined,
            page,
            pageSize: 10,
          });

          setNotes(data.notes);
          setTotalPages(data.total_pages);
        }
      } catch (error) {
        if (error instanceof Error) {
          setError(error.message);
        } else {
          setError(isTrash ? "Failed to load trash." : "Failed to load notes.");
        }
      } finally {
        setLoading(false);
      }
    }

    loadNotes();
  }, [categoryId, tagId, debouncedSearch, page, isTrash]);

  // ==========================================
  // Reset pagination when search or filters change
  // ==========================================

  useEffect(() => {
    setPage(1);
  }, [categoryId, tagId, debouncedSearch]);
  // ==========================================
  // Debounce search
  // ==========================================

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => {
      clearTimeout(timer);
    };
  }, [search]);

  // ==========================================
  // 3. Delete note
  // ==========================================

  async function handleDeleteConfirm() {
    if (!deleteNoteId) {
      return;
    }

    try {
      await deleteNote(deleteNoteId);

      setNotes((currentNotes) =>
        currentNotes.filter((note) => note.id !== deleteNoteId),
      );

      setDeleteNoteId(null);
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("Failed to delete note.");
      }
    }
  }
  //=========================================
  //Restore
  //==========================================

  async function handleRestore(id: string) {
    try {
      await restoreNote(id);

      setNotes((currentNotes) => currentNotes.filter((note) => note.id !== id));
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("Failed to restore note.");
      }
    }
  }

  // ==========================================
  // Delete forever for trash
  // ==========================================

  async function handleDeleteForever() {
    if (!deleteForeverNoteId) {
      return;
    }

    try {
      await deleteNotePermanently(deleteForeverNoteId);

      setNotes((currentNotes) =>
        currentNotes.filter((note) => note.id !== deleteForeverNoteId),
      );

      setDeleteForeverNoteId(null);
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("Failed to permanently delete note.");
      }
    }
  }

  // ==========================================
  // 4. Search notes
  // ==========================================

  // ==========================================
  // Loading
  // ==========================================

  if (loading) {
    return <Spinner />;
  }

  // ==========================================
  // Error
  // ==========================================

  if (error) {
    return <EmptyState title="Something went wrong" description={error} />;
  }

  // ==========================================
  // UI
  // ==========================================

  return (
    <div className="p-6">
      {/* =========================
          HEADER
      ========================== */}

      <div className="mb-6 flex items-center justify-between">
        <div>
          {isTrash ? (
            <>
              <h1 className="text-2xl font-bold text-gray-900">Trash 🗑️</h1>

              <p className="mt-1 text-sm text-gray-500">
                Notes you've deleted.
              </p>
            </>
          ) : (
            <>
              <h1 className="text-2xl font-bold text-gray-900">
                {getGreeting()} 👋
              </h1>

              <p className="mt-1 text-sm text-gray-500">
                Ready to capture another thought?
              </p>
            </>
          )}
        </div>

        {!isTrash && (
          <Button onClick={() => navigate("/notes/new")}>+ New Note</Button>
        )}
      </div>

      {/* =========================
          FILTERS
      ========================== */}
      {!isTrash && (
        <NoteFilters
          search={search}
          onSearchChange={setSearch}
          categories={categories}
          tags={tags}
          categoryId={categoryId}
          onCategoryChange={setCategoryId}
          tagId={tagId}
          onTagChange={setTagId}
        />
      )}

      {/* =========================
          NOTES
      ========================== */}

      {notes.length === 0 ? (
        <EmptyState
          title={
            isTrash
              ? "Trash is empty ✨"
              : search || categoryId || tagId
                ? "No notes found"
                : "It's quiet in here 🌱"
          }
          description={
            isTrash
              ? "Deleted notes will appear here."
              : search || categoryId || tagId
                ? "Try changing your search or filters."
                : "Start capturing your first thought."
          }
        />
      ) : isTrash ? (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {notes.map((note) => (
            <TrashNoteCard
              key={note.id}
              note={note}
              onRestore={handleRestore}
              onDeleteForever={setDeleteForeverNoteId}
            />
          ))}
        </div>
      ) : (
        <NoteList notes={notes} onDelete={(id) => setDeleteNoteId(id)} />
      )}

      {/* =========================
    PAGINATION
========================== */}

      {!isTrash && totalPages > 1 && (
        <div className="mt-6 flex items-center justify-center gap-4">
          <Button
            variant="secondary"
            disabled={page === 1}
            onClick={() => setPage((currentPage) => currentPage - 1)}
          >
            Previous
          </Button>

          <span className="text-sm text-gray-600">
            Page {page} of {totalPages}
          </span>

          <Button
            variant="secondary"
            disabled={page === totalPages}
            onClick={() => setPage((currentPage) => currentPage + 1)}
          >
            Next
          </Button>
        </div>
      )}

      {/* =========================
          MODAL
      ========================== */}

      <NotesModals
        deleteNoteId={deleteNoteId}
        deleteForeverNoteId={deleteForeverNoteId}
        onCloseDelete={() => setDeleteNoteId(null)}
        onCloseDeleteForever={() => setDeleteForeverNoteId(null)}
        onDelete={handleDeleteConfirm}
        onDeleteForever={handleDeleteForever}
      />
    </div>
  );
}

export default NotesPage;

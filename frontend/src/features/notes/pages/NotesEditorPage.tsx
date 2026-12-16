import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { createNote, getNote, updateNote } from "../../../lib/api/notesApi";

import type { Note, NoteCreate, NoteUpdate } from "../notesTypes";

import NoteForm from "../components/NoteForm";

import Spinner from "../../../components/Spinner";
import EmptyState from "../../../components/EmptyState";

function NotesEditorPage() {
  const navigate = useNavigate();
  const { noteId } = useParams<{ noteId: string }>();

  const [note, setNote] = useState<Note | undefined>();
  const [loading, setLoading] = useState(Boolean(noteId));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const isEditing = Boolean(noteId);

  useEffect(() => {
    if (!noteId) {
      return;
    }

    async function loadNote() {
      if (!noteId) return;
      try {
        setLoading(true);
        setError("");

        const data = await getNote(noteId);

        setNote(data);
      } catch (error) {
        if (error instanceof Error) {
          setError(error.message);
        } else {
          setError("Failed to load note.");
        }
      } finally {
        setLoading(false);
      }
    }

    loadNote();
  }, [noteId]);

  async function handleSubmit(data: NoteCreate) {
    setSaving(true);
    setError("");

    try {
      if (noteId) {
        const updateData: NoteUpdate = {
          title: data.title,
          body: data.body,
          category_id: data.category_id ?? undefined,
          tag_ids: data.tag_ids ?? undefined,
        };

        await updateNote(noteId, updateData);
      } else {
        await createNote(data);
      }

      navigate("/notes");

    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("Failed to save note.");
      }

      throw error;
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <Spinner />;
  }

  if (error && isEditing && !note) {
    return <EmptyState title="Unable to load note" description={error} />;
  }

  return (
    <div className="mx-auto max-w-3xl p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">
          {isEditing ? "Edit Note" : "New Note"}
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          {isEditing ? "Update your note." : "Create a new note."}
        </p>
      </div>

      {error && <p className="mb-4 text-sm text-red-500">{error}</p>}

      <NoteForm
        initialNote={note}
        onSubmit={handleSubmit}
        onCancel={() => navigate("/notes")}
        isLoading={saving}
      />
    </div>
  );
}

export default NotesEditorPage;

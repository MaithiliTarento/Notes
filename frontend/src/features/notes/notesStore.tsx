import { create } from "zustand";
import { getNotes } from "../../lib/api/notesApi";
import type { Note } from "./notesTypes";

interface NotesStore {
  notes: Note[];
  loading: boolean;
  error: string;

  loadNotes: (filters?: {
    categoryId?: string;
    tagId?: string;
  }) => Promise<void>;

  setNotes: (notes: Note[]) => void;
  removeNote: (id: string) => void;
}

export const useNotesStore = create<NotesStore>((set) => ({
  notes: [],
  loading: false,
  error: "",

  loadNotes: async (filters) => {
    try {
      set({ loading: true, error: "" });

      const data = await getNotes(filters);

      set({
        notes: data.notes,
        loading: false,
      });
    } catch (error) {
      set({
        loading: false,
        error:
          error instanceof Error
            ? error.message
            : "Failed to load notes.",
      });
    }
  },

  setNotes: (notes) => {
    set({ notes });
  },

  removeNote: (id) => {
    set((state) => ({
      notes: state.notes.filter((note) => note.id !== id),
    }));
  },
}));
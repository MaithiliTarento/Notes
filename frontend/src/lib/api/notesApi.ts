import { apiClient } from "./client";
import posthog from "posthog-js";
import type {
  Note,
  NoteCreate,
  NoteUpdate,
} from "../../features/notes/notesTypes";


export interface PaginatedNotesResponse {
  notes: Note[];
  total: number;
  page: number;
  page_size: number;
  total_pages: number;
}

export async function getNotes(filters?: {
  categoryId?: string;
  tagId?: string;
  search?: string;
  page?: number;
  pageSize?: number;
}): Promise<PaginatedNotesResponse> {
  const params = new URLSearchParams();

  if (filters?.categoryId) {
    params.set("category_id", filters.categoryId);
  }

  if (filters?.tagId) {
    params.set("tag_id", filters.tagId);
  }

  if (filters?.search) {
    params.set("search", filters.search);
  }

  if (filters?.page) {
    params.set("page", String(filters.page));
  }

  if (filters?.pageSize) {
    params.set("page_size", String(filters.pageSize));
  }

  const query = params.toString();

  return apiClient.get<PaginatedNotesResponse>(
    `/notes${query ? `?${query}` : ""}`,
  );
}




export async function getNote(id: string): Promise<Note> {
  return apiClient.get<Note>(`/notes/${id}`);
}

export async function createNote(data: NoteCreate): Promise<Note> {
  const note = await apiClient.post<Note>("/notes", data);
  posthog.capture("note_created");
  return note;
}

export async function updateNote(
    id:string,
    data: NoteUpdate,
):Promise<Note>{
    return apiClient.put<Note>(`/notes/${id}`,data);
}

export async function deleteNote(id: string): Promise<void> {
  await apiClient.delete(`/notes/${id}`);
  posthog.capture("note_trashed");
}


export async function getTrash(): Promise<Note[]> {
  return apiClient.get<Note[]>("/notes/trash");
}

export async function restoreNote(id: string): Promise<Note> {
  return apiClient.patch<Note>(`/notes/${id}/restore`, {});
}

export async function deleteNotePermanently(id: string): Promise<void> {
  await apiClient.delete(`/notes/${id}/permanent`);
}
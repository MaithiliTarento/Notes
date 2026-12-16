import type { Note } from "../notesTypes";
import NoteCard from "./NoteCard";

interface NoteListProps {
  notes: Note[];
  onDelete: (id: string) => void;
}

function NoteList({ notes,onDelete }: NoteListProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {notes.map((note) => (
        <NoteCard key={note.id} note={note}  onDelete={onDelete} />
      ))}
    </div>
  );
}

export default NoteList;
import type { Note } from "../notesTypes";
import Button from "../../../components/Button";

interface TrashNoteCardProps {
  note: Note;
  onRestore: (id: string) => void;
  onDeleteForever: (id: string) => void;
}

function TrashNoteCard({
  note,
  onRestore,
  onDeleteForever,
}: TrashNoteCardProps) {
  return (
    <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <h2 className="mb-2 line-clamp-2 text-lg font-semibold text-gray-900">
        {note.title}
      </h2>

      <p className="line-clamp-4 text-sm leading-6 text-gray-600">
        {note.body}
      </p>

      {note.category_name && (
        <div className="mt-3">
          <span className="text-xs font-medium text-gray-500">
            Category:
          </span>

          <span className="ml-2 rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-700">
            {note.category_name}
          </span>
        </div>
      )}

      {note.tag_names.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {note.tag_names.map((tagName) => (
            <span
              key={tagName}
              className="rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-600"
            >
              #{tagName}
            </span>
          ))}
        </div>
      )}

      <div className="mt-4 border-t border-gray-100 pt-3">
        <p className="text-xs text-gray-400">
          Deleted note
        </p>

        <div className="mt-3 flex items-center gap-3">
          <Button
            variant="secondary"
            onClick={() => onRestore(note.id)}
          >
            Restore
          </Button>

          <Button
            variant="danger"
            onClick={() => onDeleteForever(note.id)}
          >
            Delete Forever
          </Button>
        </div>
      </div>
    </article>
  );
}

export default TrashNoteCard;
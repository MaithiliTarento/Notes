import { useNavigate } from "react-router-dom";

import type { Note } from "../notesTypes";

import Button from "../../../components/Button";

interface NoteCardProps {
  note: Note;
  onDelete: (id: string) => void;
}

function NoteCard({
  note,
  onDelete,
}: NoteCardProps) {
  const navigate = useNavigate();

  return (
    <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md">

      {/* =========================
          TITLE
      ========================== */}

      <h2 className="mb-2 line-clamp-2 text-lg font-semibold text-gray-900">
        {note.title}
      </h2>


      {/* =========================
          NOTE CONTENT
      ========================== */}

      <p className="line-clamp-4 text-sm leading-6 text-gray-600">
        {note.body}
      </p>


      {/* =========================
          CATEGORY
      ========================== */}

      {note.category_name && (
        <div className="mt-4 flex items-center gap-2">

          <span className="text-xs font-medium text-gray-500">
            Category
          </span>

          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
            {note.category_name}
          </span>

        </div>
      )}


      {/* =========================
          TAGS
      ========================== */}

      {note.tag_names.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">

          {note.tag_names.map((tagName) => (
            <span
              key={tagName}
              className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700"
            >
              #{tagName}
            </span>
          ))}

        </div>
      )}


      {/* =========================
          FOOTER
      ========================== */}

      <div className="mt-5 border-t border-gray-100 pt-4">

        <p className="text-xs text-gray-400">
          Updated{" "}
          {new Date(note.updated_at).toLocaleDateString()}
        </p>


        {/* =========================
            ACTION BUTTONS
        ========================== */}

        <div className="mt-3 flex items-center gap-3">

          <Button
            onClick={() =>
              navigate(`/notes/${note.id}/edit`)
            }
          >
            Edit Note
          </Button>

          <Button
            variant="danger"
            onClick={() =>
              onDelete(note.id)
            }
          >
            Delete
          </Button>

        </div>

      </div>

    </article>
  );
}

export default NoteCard;
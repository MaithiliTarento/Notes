import { useEffect, useState } from "react";

import type {
  Note,
  NoteCreate,
} from "../notesTypes";

import type { Category } from "../../categories/categoriesTypes";
import type { Tag } from "../../tags/tagsTypes";

import { getCategories } from "../../../lib/api/categoriesApi";
import { getTags } from "../../../lib/api/tagsApi";

import Input from "../../../components/Input";
import Button from "../../../components/Button";
import Spinner from "../../../components/Spinner";

interface NoteFormProps {
  initialNote?: Note;
  onSubmit: (data: NoteCreate) => Promise<void>;
  onCancel: () => void;
  isLoading?: boolean;
}

function NoteForm({
  initialNote,
  onSubmit,
  onCancel,
  isLoading = false,
}: NoteFormProps) {

  // -----------------------------
  // Note fields
  // -----------------------------

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  // -----------------------------
  // Category + tag fields
  // -----------------------------

  const [categories, setCategories] = useState<Category[]>([]);
  const [tags, setTags] = useState<Tag[]>([]);

  const [categoryId, setCategoryId] = useState<string | null>(null);
  const [tagIds, setTagIds] = useState<string[]>([]);

  // -----------------------------
  // UI state
  // -----------------------------

  const [error, setError] = useState("");
  const [loadingOptions, setLoadingOptions] = useState(true);


  // ==========================================
  // 1. Load categories and tags
  // ==========================================

  useEffect(() => {

    async function loadOptions() {
      try {
        setLoadingOptions(true);
        setError("");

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

      } finally {
        setLoadingOptions(false);
      }
    }

    loadOptions();

  }, []);


  // ==========================================
  // 2. Load existing note when editing
  // ==========================================

  useEffect(() => {

    if (initialNote) {

      setTitle(initialNote.title);
      setBody(initialNote.body);

      setCategoryId(initialNote.category_id);

      setTagIds(initialNote.tag_ids ?? []);
    }

  }, [initialNote]);


  // ==========================================
  // 3. Handle tag checkbox
  // ==========================================

  function handleTagChange(tagId: string) {

    setTagIds((currentTagIds) => {

      // If tag is already selected → remove it
      if (currentTagIds.includes(tagId)) {

        return currentTagIds.filter(
          (id) => id !== tagId
        );
      }

      // Otherwise → add it
      return [...currentTagIds, tagId];

    });
  }


  // ==========================================
  // 4. Submit form
  // ==========================================

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>,
  ) {

    event.preventDefault();

    setError("");

    // Validate title
    if (!title.trim()) {
      setError("Title is required.");
      return;
    }

    // Validate body
    if (!body.trim()) {
      setError("Note content is required.");
      return;
    }

    try {

      await onSubmit({

        title: title.trim(),

        body: body.trim(),

        category_id: categoryId,

        tag_ids: tagIds,

      });

    } catch (error) {

      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("Failed to save note.");
      }

    }
  }


  // ==========================================
  // Loading categories/tags
  // ==========================================

  if (loadingOptions) {
    return <Spinner />;
  }


  // ==========================================
  // JSX
  // ==========================================

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6"
    >

      {/* =========================
          TITLE
      ========================== */}

      <Input
        id="note-title"
        label="Title"
        placeholder="Enter note title"
        value={title}
        onChange={(event) =>
          setTitle(event.target.value)
        }
        disabled={isLoading}
      />


      {/* =========================
          BODY
      ========================== */}

      <div className="flex w-full flex-col gap-1">

        <label
          htmlFor="note-body"
          className="text-sm font-medium text-gray-700"
        >
          Content
        </label>

        <textarea
          id="note-body"
          value={body}
          onChange={(event) =>
            setBody(event.target.value)
          }
          placeholder="Write your note..."
          disabled={isLoading}
          rows={12}
         className="w-full rounded-md border border-gray-200 px-3 py-2 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 disabled:opacity-50"
        />

      </div>


      {/* =========================
          CATEGORY
      ========================== */}

      <div className="flex w-full flex-col gap-1">

        <label
          htmlFor="note-category"
          className="text-sm font-medium text-gray-700"
        >
          Category
        </label>

        <select
          id="note-category"
          value={categoryId ?? ""}
          onChange={(event) =>
            setCategoryId(
              event.target.value || null
            )
          }
          disabled={isLoading}
        className="w-full rounded-md border border-gray-200 px-3 py-2 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 disabled:opacity-50"
        >

          <option value="">
            No category
          </option>

          {categories.map((category) => (
            <option
              key={category.id}
              value={category.id}
            >
              {category.name}
            </option>
          ))}

        </select>

      </div>


      {/* =========================
          TAGS
      ========================== */}

      <div className="flex w-full flex-col gap-2">

        <p className="text-sm font-medium text-gray-700">
          Tags
        </p>

        {tags.length === 0 ? (

          <p className="text-sm text-gray-500">
            You haven't created any tags yet.
          </p>

        ) : (

          <div className="flex flex-wrap gap-3">

            {tags.map((tag) => (

              <label
                key={tag.id}
                className="flex cursor-pointer items-center gap-2 rounded-md border border-gray-200 px-3 py-2"
              >

                <input
                  type="checkbox"
                  checked={tagIds.includes(tag.id)}
                  onChange={() =>
                    handleTagChange(tag.id)
                  }
                  disabled={isLoading}
                  className="h-4 w-4"
                />

                <span className="text-sm text-gray-700">
                  {tag.name}
                </span>

              </label>

            ))}

          </div>

        )}

      </div>


      {/* =========================
          ERROR
      ========================== */}

      {error && (

        <p className="text-sm text-red-500">
          {error}
        </p>

      )}


      {/* =========================
          BUTTONS
      ========================== */}

      <div className="flex gap-3">

        <Button
          type="submit"
          isLoading={isLoading}
        >
          {initialNote
            ? "Update Note"
            : "Create Note"}
        </Button>

        <Button
          type="button"
          variant="secondary"
          onClick={onCancel}
          disabled={isLoading}
        >
          Cancel
        </Button>

      </div>

    </form>
  );
}

export default NoteForm;
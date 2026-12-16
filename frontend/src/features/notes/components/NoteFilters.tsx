import Input from "../../../components/Input";

import type { Category } from "../../categories/categoriesTypes";
import type { Tag } from "../../tags/tagsTypes";

interface NoteFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;

  categories: Category[];
  tags: Tag[];

  categoryId: string | null;
  onCategoryChange: (value: string | null) => void;

  tagId: string | null;
  onTagChange: (value: string | null) => void;
}

function NoteFilters({
  search,
  onSearchChange,
  categories,
  tags,
  categoryId,
  onCategoryChange,
  tagId,
  onTagChange,
}: NoteFiltersProps) {
  return (
    <div className="mb-6 space-y-4">

      {/* Search */}
      <Input
        id="note-search"
        type="search"
        label="Search notes"
        placeholder="Search by title or content..."
        value={search}
        onChange={(event) =>
          onSearchChange(event.target.value)
        }
      />

      {/* Category + Tag filters */}
      <div className="grid gap-4 sm:grid-cols-2">

        {/* Category */}
        <div className="flex flex-col gap-1">

          <label
            htmlFor="category-filter"
            className="text-sm font-medium text-gray-700"
          >
            Filter by category
          </label>

          <select
            id="category-filter"
            value={categoryId ?? ""}
            onChange={(event) =>
              onCategoryChange(
                event.target.value || null
              )
            }
            className="w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
          >
            <option value="">
              All categories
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

        {/* Tag */}
        <div className="flex flex-col gap-1">

          <label
            htmlFor="tag-filter"
            className="text-sm font-medium text-gray-700"
          >
            Filter by tag
          </label>

          <select
            id="tag-filter"
            value={tagId ?? ""}
            onChange={(event) =>
              onTagChange(
                event.target.value || null
              )
            }
            className="w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
          >
            <option value="">
              All tags
            </option>

            {tags.map((tag) => (
              <option
                key={tag.id}
                value={tag.id}
              >
                {tag.name}
              </option>
            ))}
          </select>

        </div>

      </div>
    </div>
  );
}

export default NoteFilters;
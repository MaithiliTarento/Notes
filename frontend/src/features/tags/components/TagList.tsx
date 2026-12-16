import type { Tag } from "../tagsTypes";

import Button from "../../../components/Button";
import EmptyState from "../../../components/EmptyState";
import Spinner from "../../../components/Spinner";

interface TagListProps {
  tags: Tag[];
  isLoading?: boolean;
  onEdit: (tag: Tag) => void;
  onDelete: (id: string) => void;
}

function TagList({
  tags,
  isLoading = false,
  onEdit,
  onDelete,
}: TagListProps) {
  if (isLoading) {
    return <Spinner />;
  }

  if (tags.length === 0) {
    return (
      <EmptyState
        title="No tags"
        description="You haven't created any tags yet."
      />
    );
  }

  return (
    <div className="space-y-3">
      {tags.map((tag) => (
        <div
          key={tag.id}
          className="flex items-center justify-between rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
        >
          <div>
            <h3 className="font-medium text-gray-900">
              #{tag.name}
            </h3>

            <p className="text-xs text-gray-400">
              Created{" "}
              {new Date(tag.created_at).toLocaleDateString()}
            </p>
          </div>

          <div className="flex gap-2">
            <Button
              variant="secondary"
              onClick={() => onEdit(tag)}
            >
              Edit
            </Button>

            <Button
              variant="danger"
              onClick={() => onDelete(tag.id)}
            >
              Delete
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TagList;
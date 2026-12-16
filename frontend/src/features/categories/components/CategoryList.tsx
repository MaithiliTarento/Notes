import type { Category } from "../categoriesTypes";

import Button from "../../../components/Button";
import EmptyState from "../../../components/EmptyState";
import Spinner from "../../../components/Spinner";

interface CategoryListProps {
  categories: Category[];
  isLoading?: boolean;
  onEdit: (category: Category) => void;
  onDelete: (id: string) => void;
}

function CategoryList({
  categories,
  isLoading = false,
  onEdit,
  onDelete,
}: CategoryListProps) {
  if (isLoading) {
    return <Spinner />;
  }

  if (categories.length === 0) {
    return (
      <EmptyState
        title="No categories"
        description="You haven't created any categories yet."
      />
    );
  }

  return (
    <div className="space-y-3">
      {categories.map((category) => (
        <div
          key={category.id}
          className="flex items-center justify-between rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
        >
          <div>
            <h3 className="font-medium text-gray-900">{category.name}</h3>

            <p className="text-xs text-gray-400">
              Created {new Date(category.created_at).toLocaleDateString()}
            </p>
          </div>

          <div className="flex gap-2">
            <Button variant="secondary" onClick={() => onEdit(category)}>
              Edit
            </Button>

            <Button variant="danger" onClick={() => onDelete(category.id)}>
              Delete
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default CategoryList;

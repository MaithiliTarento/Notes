import { useEffect, useState } from "react";

import type {
  Category,
  CategoryCreate,
} from "../categoriesTypes";

import Input from "../../../components/Input";
import Button from "../../../components/Button";

interface CategoryFormProps {
  initialCategory?: Category;
  onSubmit: (data: CategoryCreate) => Promise<void>;
  onCancel: () => void;
  isLoading?: boolean;
}

function CategoryForm({
  initialCategory,
  onSubmit,
  onCancel,
  isLoading = false,
}: CategoryFormProps) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (initialCategory) {
      setName(initialCategory.name);
    }
  }, [initialCategory]);

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    setError("");

    if (!name.trim()) {
      setError("Category name is required.");
      return;
    }

    try {
      await onSubmit({
        name: name.trim(),
      });
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("Failed to save category.");
      }
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      <Input
        id="category-name"
        label="Category Name"
        placeholder="Enter category name"
        value={name}
        onChange={(event) => setName(event.target.value)}
        disabled={isLoading}
      />

      {error && (
        <p className="text-sm text-red-500">
          {error}
        </p>
      )}

      <div className="flex gap-3">
        <Button
          type="submit"
          isLoading={isLoading}
        >
          {initialCategory
            ? "Update Category"
            : "Create Category"}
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

export default CategoryForm;
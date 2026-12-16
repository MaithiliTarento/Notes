import { useEffect, useState } from "react";

import type {
  Tag,
  TagCreate,
} from "../tagsTypes";

import Input from "../../../components/Input";
import Button from "../../../components/Button";

interface TagFormProps {
  initialTag?: Tag;
  onSubmit: (data: TagCreate) => Promise<void>;
  onCancel: () => void;
  isLoading?: boolean;
}

function TagForm({
  initialTag,
  onSubmit,
  onCancel,
  isLoading = false,
}: TagFormProps) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (initialTag) {
      setName(initialTag.name);
    } else {
      setName("");
    }
  }, [initialTag]);

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    setError("");

    if (!name.trim()) {
      setError("Tag name is required.");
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
        setError("Failed to save tag.");
      }
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4"
    >
      <Input
        id="tag-name"
        label="Tag name"
        placeholder="Enter tag name"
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
          {initialTag ? "Update Tag" : "Create Tag"}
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

export default TagForm;
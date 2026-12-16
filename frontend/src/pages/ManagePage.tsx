import { useEffect, useState } from "react";

import {
  createCategory,
  deleteCategory,
  getCategories,
  updateCategory,
} from "../lib/api/categoriesApi";

import { createTag, deleteTag, getTags, updateTag } from "../lib/api/tagsApi";

import type {
  Category,
  CategoryCreate,
} from "../features/categories/categoriesTypes";

import type { Tag, TagCreate } from "../features/tags/tagsTypes";

import CategoryList from "../features/categories/components/CategoryList";
import CategoryForm from "../features/categories/components/CategoryForm";

import TagList from "../features/tags/components/TagList";
import TagForm from "../features/tags/components/TagForm";

import Button from "../components/Button";
import Modal from "../components/Modal";
import Spinner from "../components/Spinner";

function ManagePage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [tags, setTags] = useState<Tag[]>([]);

  const [loading, setLoading] = useState(true);
  const [savingCategory, setSavingCategory] = useState(false);
  const [savingTag, setSavingTag] = useState(false);
  const [error, setError] = useState("");

  const [editingCategory, setEditingCategory] = useState<
    Category | undefined
  >();
  const [editingTag, setEditingTag] = useState<Tag | undefined>();

  const [deleteCategoryId, setDeleteCategoryId] = useState<string | null>(null);
  const [deleteTagId, setDeleteTagId] = useState<string | null>(null);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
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
        setLoading(false);
      }
    }

    loadData();
  }, []);

  // Category Submit
  async function handleCategorySubmit(data: CategoryCreate) {
    try {
      setSavingCategory(true);
      if (editingCategory) {
        const updated = await updateCategory(editingCategory.id, data);
        setCategories((current) =>
          current.map((cat) => (cat.id === updated.id ? updated : cat)),
        );
      } else {
        const created = await createCategory(data);
        setCategories((current) => [...current, created]);
      }
      setEditingCategory(undefined);
    } catch (err) {
      throw err;
    } finally {
      setSavingCategory(false);
    }
  }

  // Tag Submit
  async function handleTagSubmit(data: TagCreate) {
    try {
      setSavingTag(true);
      if (editingTag) {
        const updated = await updateTag(editingTag.id, data);
        setTags((current) =>
          current.map((tag) => (tag.id === updated.id ? updated : tag)),
        );
      } else {
        const created = await createTag(data);
        setTags((current) => [...current, created]);
      }
      setEditingTag(undefined);
    } catch (err) {
      throw err;
    } finally {
      setSavingTag(false);
    }
  }

  // Delete Category
  async function handleDeleteCategoryConfirm() {
    if (!deleteCategoryId) return;

    try {
      await deleteCategory(deleteCategoryId);
      setCategories((current) =>
        current.filter((category) => category.id !== deleteCategoryId),
      );
      setDeleteCategoryId(null);
    } catch (err) {
      setError("Failed to delete category.");
    }
  }

  // Delete Tag
  async function handleDeleteTagConfirm() {
    if (!deleteTagId) return;

    try {
      await deleteTag(deleteTagId);
      setTags((current) => current.filter((tag) => tag.id !== deleteTagId));
      setDeleteTagId(null);
    } catch (err) {
      setError("Failed to delete tag.");
    }
  }

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Manage</h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage your categories and tags.
        </p>
      </div>

      {error && (
        <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-3">
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* ================= CATEGORIES SECTION ================= */}
        <section className="rounded-xl border border-gray-200 bg-gray-50 p-6">
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Categories</h2>
            <p className="mt-1 text-sm text-gray-500">
              Create, edit, or delete your categories.
            </p>
          </div>

          {/* Category Inline Form */}
          <div className="mb-8 rounded-lg border border-gray-200 bg-white p-5">
            <h3 className="mb-4 text-lg font-medium text-gray-900">
              {editingCategory ? "Edit Category" : "Add Category"}
            </h3>

            <CategoryForm
              initialCategory={editingCategory}
              onSubmit={handleCategorySubmit}
              onCancel={() => setEditingCategory(undefined)}
              isLoading={savingCategory}
            />
          </div>

          {/* Category List */}
          <CategoryList
            categories={categories}
            isLoading={loading}
            onEdit={(category) => setEditingCategory(category)}
            onDelete={(id) => setDeleteCategoryId(id)}
          />
        </section>

        {/* ================= TAGS SECTION ================= */}
        <section className="rounded-xl border border-gray-200 bg-gray-50 p-6">
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Tags</h2>
            <p className="mt-1 text-sm text-gray-500">
              Create, edit, or delete your tags.
            </p>
          </div>

          {/* Tag Inline Form (Mirrors Categories Form) */}
          <div className="mb-8 rounded-lg border border-gray-200 bg-white p-5">
            <h3 className="mb-4 text-lg font-medium text-gray-900">
              {editingTag ? "Edit Tag" : "Add Tag"}
            </h3>

            <TagForm
              initialTag={editingTag}
              onSubmit={handleTagSubmit}
              onCancel={() => setEditingTag(undefined)}
              isLoading={savingTag}
            />
          </div>

          {/* Tag List */}
          <TagList
            tags={tags}
            isLoading={loading}
            onEdit={(tag) => setEditingTag(tag)}
            onDelete={(id) => setDeleteTagId(id)}
          />
        </section>
      </div>

      {/* ================= DELETE CONFIRMATION MODALS ================= */}
      {/* Category Delete Modal */}
      <Modal
        isOpen={deleteCategoryId !== null}
        onClose={() => setDeleteCategoryId(null)}
        title="Delete Category"
      >
        <div className="space-y-4">
          <p className="text-sm text-gray-600">
            Are you sure you want to delete this category? This action cannot be
            undone.
          </p>

          <div className="flex justify-end gap-3">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setDeleteCategoryId(null)}
            >
              Cancel
            </Button>

            <Button
              type="button"
              variant="danger"
              onClick={handleDeleteCategoryConfirm}
            >
              Delete
            </Button>
          </div>
        </div>
      </Modal>

      {/* Tag Delete Modal */}
      <Modal
        isOpen={deleteTagId !== null}
        onClose={() => setDeleteTagId(null)}
        title="Delete Tag"
      >
        <div className="space-y-4">
          <p className="text-sm text-gray-600">
            Are you sure you want to delete this tag? This action cannot be
            undone.
          </p>

          <div className="flex justify-end gap-3">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setDeleteTagId(null)}
            >
              Cancel
            </Button>

            <Button
              type="button"
              variant="danger"
              onClick={handleDeleteTagConfirm}
            >
              Delete
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default ManagePage;

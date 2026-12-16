import { apiClient } from "./client";

import type {
  Category,
  CategoryCreate,
  CategoryUpdate,
} from "../../features/categories/categoriesTypes";

export async function getCategories(): Promise<Category[]> {
  return apiClient.get<Category[]>("/categories");
}

export async function getCategory(id: string): Promise<Category> {
  return apiClient.get<Category>(`/categories/${id}`);
}

export async function createCategory(
  data: CategoryCreate
): Promise<Category> {
  return apiClient.post<Category>("/categories", data);
}

export async function updateCategory(
  id: string,
  data: CategoryUpdate
): Promise<Category> {
  return apiClient.put<Category>(
    `/categories/${id}`,
    data
  );
}

export async function deleteCategory(id: string): Promise<void> {
  await apiClient.delete(`/categories/${id}`);
}
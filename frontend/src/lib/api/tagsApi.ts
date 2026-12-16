import { apiClient } from "./client";

import type {
  Tag,
  TagCreate,
  TagUpdate,
} from "../../features/tags/tagsTypes";

export async function getTags(): Promise<Tag[]> {
  return apiClient.get<Tag[]>("/tags");
}

export async function getTag(id: string): Promise<Tag> {
  return apiClient.get<Tag>(`/tags/${id}`);
}

export async function createTag(data: TagCreate): Promise<Tag> {
  return apiClient.post<Tag>("/tags", data);
}

export async function updateTag(
  id: string,
  data: TagUpdate,
): Promise<Tag> {
  return apiClient.put<Tag>(`/tags/${id}`, data);
}

export async function deleteTag(id: string): Promise<void> {
  await apiClient.delete(`/tags/${id}`);
}
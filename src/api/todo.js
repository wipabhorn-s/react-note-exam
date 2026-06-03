import { api } from "./client";

const userId = "cf23c026-f063-458b-bed3-92ee708c992e";

export async function getTodos() {
  const response = await api.get(`/users/${userId}/notes`);
  return response.data;
}

export async function getTodo(noteId) {
  const response = await api.get(`/users/${userId}/notes/${noteId}`);
  return response.data;
}

export async function createTodo({ title, content }) {
  const response = await api.post(`/users/${userId}/notes`, { title, content });
  return response.data;
}

export async function updateTodo({ noteId, title, content }) {
  const response = await api.patch(`/users/${userId}/notes/${noteId}`, {
    title,
    content,
  });
  return response.data;
}

export async function deleteTodo(noteId) {
  const response = await api.delete(`/users/${userId}/notes/${noteId}`);
  return response.data;
}

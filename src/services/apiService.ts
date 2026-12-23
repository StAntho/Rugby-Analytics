import type { BackendResponse } from "../types/Api";

export async function checkBackend(): Promise<BackendResponse> {
  const response = await fetch("http://localhost:3000/api/health");

  if (!response.ok) {
    throw new Error("Erreur de communication avec le backend");
  }

  const data: BackendResponse = await response.json();

  return data;
}
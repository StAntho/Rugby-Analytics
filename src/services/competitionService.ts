import type { CompetitionResponse, Competition } from "../types/Competition";

export async function getCompetitions(): Promise<CompetitionResponse> {
  const response = await fetch("http://localhost:3000/api/competitions");

  if(!response.ok) {throw new Error(`Erreur HTTP : ${response.status}`);}

  const data: CompetitionResponse = await response.json();

  return data;
}


export async function getCompetitionById(
  id: string
): Promise<Competition> {
  const response = await fetch(
    `http://localhost:3000/api/competitions/${id}`
  );

  if (!response.ok) {
    throw new Error(`Erreur HTTP : ${response.status}`);
  }

  const data: Competition = await response.json();

  return data;
}
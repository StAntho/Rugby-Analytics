export interface Competition {
  id: string;
  name: string;
  region: string;
  country: string | null;
  type: string;
  code: string;
  seasons: number;
}

export interface CompetitionResponse {
  count: number;
  data: Competition[];
}
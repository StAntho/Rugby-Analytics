export interface CompetitionCoverage {
    tier: string;
    results: number;
    full_timeline_pct: number;
    team_scoring_pct: number;
}

export interface Competition {
    id: string;
    name: string;
    region: string;
    country: string | null;
    type: string;
    code: string;
    seasons: number;
    coverage: CompetitionCoverage;
}

export interface CompetitionResponse {
    count: number;
    data: Competition[];
}
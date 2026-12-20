export type Result = "win" | "loss" | "draw";

export type MatchFilter = "all" | "win" | "loss" | "draw";

export interface Match {
    id: number;
    team: string;
    opponent: string;
    points: number;
    conceded: number;
    result: Result;
    isHome: boolean;
}
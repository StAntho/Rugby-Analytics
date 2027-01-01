import { useState, useEffect } from "react";
import type { Competition } from "../types/Competition";
import { getCompetitions } from "../services/competitionService";

function useCompetitions() {
    const [competitions, setCompetitions] = useState<Competition[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    useEffect(() => {
    async function fetchCompetition() {
        try {
        const data = await getCompetitions();
        setCompetitions(data.data);
        } catch {
        setError("Impossible de récupérer les compétitions.");
        } finally {
        setLoading(false);
        }
    }

    fetchCompetition();
    }, []);

    return {
        competitions,
        loading,
        error
    };
}

export default useCompetitions;
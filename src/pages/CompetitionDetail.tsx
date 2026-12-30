import { useState, useEffect } from "react";
import { useParams } from "react-router";
import type { Competition } from "../types/Competition";
import { getCompetitionById } from "../services/competitionService";

function CompetitionDetail() {
  const [competition, setCompetition] = useState<Competition|null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const { id } = useParams();

  useEffect(() => {
    async function fetchCompetition() {
        if (!id) {
        setError("Identifiant de compétition manquant.");
        setLoading(false);
        return;
        }

        try {
        const data = await getCompetitionById(id);
        setCompetition(data);
        } catch {
        setError("Impossible de récupérer la compétition.");
        } finally {
        setLoading(false);
        }
    }

    fetchCompetition();
    }, [id]);

  if (loading) {
      return <p>Chargement de la compétition...</p>;
  }

  if (error !== null) {
      return <p>{error}</p>;
  }

  if (competition === null) {
    return <p>Compétition introuvable</p>
  }

  return (
    <article>
        <h2>{competition.name}</h2>
            <p>{competition.region}</p>
            <p>
            {competition.country === null
                ? "Pays non renseigné"
                : competition.country }</p>

            <p>{competition.type} - {competition.code}</p>
            <p>{competition.seasons}</p>
    </article>
  );

}


export default CompetitionDetail;
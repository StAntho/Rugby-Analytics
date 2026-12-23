import {useState, useEffect} from 'react';
import type { Competition } from '../types/Competition';
import { getCompetitions } from '../services/competitionService';

function CompetitionList() {
  const [competitions, setCompetitions] = useState<Competition[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchCompetition() {
        try {
            const data = await getCompetitions();
            setCompetitions(data.data);
        } catch(error){
            setError("Impossible de récupérer les compétitions.")
        } finally {
            setLoading(false)
        }
    }
    fetchCompetition();
  }, []);

  if (loading) {
      return <p>Chargement des compétitions...</p>;
  }

  if (error !== null) {
      return <p>{error}</p>;
  }

  return (
    <div>
        <h2>Liste des compétitions</h2>

        {competitions.map((comp) => (
        <article key={comp.id}>
            <h3>{comp.name}</h3>
            <p>{comp.region}</p>
            <p>
            {comp.country === null
                ? "Pays non renseigné"
                : comp.country }</p>

            <p>{comp.type} - {comp.code}</p>
        </article>
        ))}
    </div>
  );
}

export default CompetitionList;
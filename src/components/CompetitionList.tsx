import {useState, useEffect} from 'react';
import type { Competition } from '../types/Competition';
import { getCompetitions } from '../services/competitionService';
import { Link } from "react-router";
import CompetitionCard from './CompetitionCard';
import RegionFilter from './RegionFilter';

function CompetitionList() {
  const [competitions, setCompetitions] = useState<Competition[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [region, setRegion] = useState<string>("all");
  const regions = [...new Set(
    competitions.map((competition) => competition.region)
  )];
  const filteredCompetitions = competitions.filter(
    (compet) => region === "all" || compet.region === region
  );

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
        <RegionFilter
            regions={regions}
            selectedRegion={region}
            onRegionChange={setRegion}
        ></RegionFilter>
        <h2>Liste des compétitions</h2>
        <button onClick={() => setRegion("all")}>
            Réinitialiser le filtre
        </button>
        <p>
          {filteredCompetitions.length === 0
            ? "Aucune compétition trouvée"
            : `${filteredCompetitions.length} compétitions trouvées`}
        </p>
        {filteredCompetitions.map((comp) => (
        <CompetitionCard
            key={comp.id}
            competition={comp}
        />
        ))}
    </div>
  );
}

export default CompetitionList;
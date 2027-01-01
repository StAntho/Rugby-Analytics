import {useState} from 'react';
import CompetitionCard from './CompetitionCard';
import RegionFilter from './RegionFilter';
import useCompetitions from '../hooks/useCompetitions';

function CompetitionList() {
  const [region, setRegion] = useState<string>("all");
  const { competitions, loading, error } = useCompetitions();
  const regions = [...new Set(
    competitions.map((competition) => competition.region)
  )];
  const filteredCompetitions = competitions.filter(
    (compet) => region === "all" || compet.region === region
  );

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
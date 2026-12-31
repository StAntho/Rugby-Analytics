import type { Competition } from "../types/Competition";

interface CompetitionCardProps {
  competition: Competition;
}

function CompetitionCard(props: CompetitionCardProps) {
    return (
        <article>
            <h3>{props.competition.name}</h3>
            <p>{props.competition.region}</p>
            <p>{props.competition.country}</p>
            <p>{props.competition.type} - {props.competition.code}</p>
        </article>
    );
}

export default CompetitionCard;
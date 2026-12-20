type Result = "win" | "loss" | "draw";

interface MatchCardProps {
    id:number,
    team: string,
    opponent: string,
    points: number,
    conceded: number,
    result: Result,
    isHome: boolean
}

function MatchCard(props: MatchCardProps) {
  let resultLabel: string;

  if (props.result === "win") {
    resultLabel = "🟢 Victoire";
  } else if (props.result === "loss") {
    resultLabel = "🔴 Défaite";
  } else {
    resultLabel = "🟡 Match nul";
  }


  return (
    <article>
        <h2>{props.team} - {props.opponent}</h2>

        <p>Score : {props.points} - {props.conceded}</p>

        <p>{resultLabel}</p>

        <p>
            {props.isHome
                ? "🏠 Match à domicile"
                : "✈️ Match à l'extérieur"}</p>
    </article>
  );
}

export default MatchCard;
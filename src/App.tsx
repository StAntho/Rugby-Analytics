import { useEffect, useState } from "react";
import { checkBackend } from "./services/apiService";
import Header from './components/Header';
import MatchCard from './components/MatchCard';
import './App.css'
import type { Match, MatchFilter } from "./types/Match";
import CompetitionList from "./components/CompetitionList";
// import PostList from "./components/PostList";
import { Routes, Route } from "react-router";
import Home from "./pages/Home";
import Competitions from "./pages/Competitions";
import Navigation from "./components/Naviguation";
import NotFound from "./pages/NotFound";
import CompetitionDetail from "./pages/CompetitionDetail";

function App() {
  return (
    <div>
      <Header />
      <Navigation />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/competitions" element={<Competitions />} />
        <Route
          path="/competitions/:id"
          element={<CompetitionDetail />}
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;

const matches: Match[] = [
  {
    id: 1,
    team: "Toulouse",
    opponent: "Bordeaux",
    points: 32,
    conceded: 25,
    result: "win",
    isHome: true
  },
  {
    id: 2,
    team: "Toulouse",
    opponent: "Racing 92",
    points: 28,
    conceded: 30,
    result: "loss",
    isHome: false
  }
];

// function App() {
//   const [backendStatus, setBackendStatus] = useState<string>("Vérification...");

//   useEffect(() => {
//     async function verifyBackend() {
//       try {
//         const data = await checkBackend();
//         setBackendStatus(data.message);
//       } catch {
//         setBackendStatus("Backend indisponible");
//       }
//     }

//     verifyBackend();
//   }, []);
//   const [filter, setFilter] = useState<MatchFilter>("all");
//   const [search, setSearch] = useState<string>("");
//   const filteredMatches = matches.filter((match) => {
//     const matchesFilter =
//       filter === "all" || match.result === filter;

//     const matchesSearch =
//       match.team.toLowerCase().includes(search.toLowerCase()) ||
//       match.opponent.toLowerCase().includes(search.toLowerCase());

//     return matchesFilter && matchesSearch;
//   });
//   const countMatches = filteredMatches.length;
//   return (
//     <div>      
//       <Header />
//       <p>Statut du serveur : {backendStatus}</p>
//       <button onClick={() => setFilter("all")}>
//         Tous les matchs
//       </button>

//       <button onClick={() => setFilter("win")}>
//         Victoires
//       </button>

//       <button onClick={() => setFilter("loss")}>
//         Défaites
//       </button>

//       <button onClick={() => setFilter("draw")}>
//         Matchs nuls
//       </button>

//       <button onClick={() => {
//         setFilter("all"); setSearch("")
//         }}
//       >
//         Réinitialiser
//       </button>
//       <input
//                 type="text"
//                 placeholder="Rechercher une équipe..."
//                 value={search}
//                 onChange={(event) => setSearch(event.target.value)}
//             />
//       <p>
//         {countMatches === 0
//           ? "Aucun match trouvé"
//           : `${countMatches} matchs trouvés`}
//       </p>
      
//       {filteredMatches.map((match) => (
//           <MatchCard
//             key={match.id}
//             {...match}
//           />
//       ))}
//       <CompetitionList/>
//     </div>
//   );
// }

// export default App;

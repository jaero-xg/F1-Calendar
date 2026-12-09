
import { Race } from "../types";

// 2026 F1 season — 23 championship rounds
// Bahrain (Sakhir) and Saudi Arabia (Jeddah) cancelled.
// Bahrain Grand Prix relocated to Sepang, Malaysia.
// Sprint rounds: China (R2), Miami (R4), Canada (R5),
// Great Britain (R9), Netherlands (R12), Singapore (R17).
// Saturday race days: Azerbaijan (R15), Las Vegas (R21).

export const races: Race[] = [
  // ─── CANCELLED RACES ────────────────────────────────────────────────────
  {
    id: "bahrain",
    round: 0,
    name: "Bahrain Grand Prix",
    circuit: "Bahrain International Circuit",
    location: "Sakhir",
    country: "Bahrain",
    date: "2026-04-10",
    endDate: "2026-04-12",
    status: "cancelled",
    isSprint: false,
    isSaturday: false,
    trackId: "bahrain",
    cancellationReason: "Cancelled by Formula 1 and the FIA",
    sessions: [],
    circuitSvg: "/circuits/Bahrain.svg",
  },
  {
    id: "saudi-arabia",
    round: 0,
    name: "Saudi Arabian Grand Prix",
    circuit: "Jeddah Corniche Circuit",
    location: "Jeddah",
    country: "Saudi Arabia",
    date: "2026-04-17",
    endDate: "2026-04-19",
    status: "cancelled",
    isSprint: false,
    isSaturday: false,
    trackId: "jeddah",
    cancellationReason: "Cancelled by Formula 1 and the FIA",
    sessions: [],
    circuitSvg: "/circuits/Saudi-Arabia.svg",
  },

  // ─── COMPLETED RACES ────────────────────────────────────────────────────

  // R1 — Australia
  // Winner: George Russell | Pole: George Russell | FL: Max Verstappen
  {
    id: "australia",
    round: 1,
    name: "Australian Grand Prix",
    circuit: "Albert Park Circuit",
    location: "Melbourne",
    country: "Australia",
    date: "2026-03-06",
    endDate: "2026-03-08",
    status: "completed",
    isSprint: false,
    isSaturday: false,
    trackId: "albert-park",
    winner: "George Russell",
    fastestLap: "Max Verstappen",
    polePosition: "George Russell",
    sessions: [],
    circuitSvg: "/circuits/Australia.svg",
  },

  // R2 — China (Sprint)
  // Winner: Kimi Antonelli | Pole: Kimi Antonelli | FL: Kimi Antonelli
  {
    id: "china",
    round: 2,
    name: "Chinese Grand Prix",
    circuit: "Shanghai International Circuit",
    location: "Shanghai",
    country: "China",
    date: "2026-03-13",
    endDate: "2026-03-15",
    status: "completed",
    isSprint: true,
    isSaturday: false,
    trackId: "shanghai",
    winner: "Kimi Antonelli",
    fastestLap: "Kimi Antonelli",
    polePosition: "Kimi Antonelli",
    sessions: [],
    circuitSvg: "/circuits/China.svg",
  },

  // R3 — Japan
  // Winner: Kimi Antonelli | Pole: Kimi Antonelli | FL: Kimi Antonelli
  {
    id: "japan",
    round: 3,
    name: "Japanese Grand Prix",
    circuit: "Suzuka International Racing Course",
    location: "Suzuka",
    country: "Japan",
    date: "2026-03-27",
    endDate: "2026-03-29",
    status: "completed",
    isSprint: false,
    isSaturday: false,
    trackId: "suzuka",
    winner: "Kimi Antonelli",
    fastestLap: "Kimi Antonelli",
    polePosition: "Kimi Antonelli",
    sessions: [],
    circuitSvg: "/circuits/Suzuka.svg",
  },

  // R4 — Miami (Sprint)
  // Winner: Kimi Antonelli | Pole: Kimi Antonelli | FL: Lando Norris
  {
    id: "miami",
    round: 4,
    name: "Miami Grand Prix",
    circuit: "Miami International Autodrome",
    location: "Miami Gardens",
    country: "USA",
    date: "2026-05-01",
    endDate: "2026-05-03",
    status: "completed",
    isSprint: true,
    isSaturday: false,
    trackId: "miami",
    winner: "Kimi Antonelli",
    fastestLap: "Lando Norris",
    polePosition: "Kimi Antonelli",
    sessions: [],
    circuitSvg: "/circuits/Miami.svg",
  },

  // R5 — Canada (Sprint)
  // Winner: Kimi Antonelli | Pole: George Russell | FL: Kimi Antonelli
  {
    id: "canada",
    round: 5,
    name: "Canadian Grand Prix",
    circuit: "Circuit Gilles Villeneuve",
    location: "Montréal",
    country: "Canada",
    date: "2026-05-22",
    endDate: "2026-05-24",
    status: "completed",
    isSprint: true,
    isSaturday: false,
    trackId: "montreal",
    winner: "Kimi Antonelli",
    fastestLap: "Kimi Antonelli",
    polePosition: "George Russell",
    sessions: [],
    circuitSvg: "/circuits/Canada.svg",
  },

  // R6 — Monaco
  // Winner: Kimi Antonelli | Pole: Kimi Antonelli | FL: Kimi Antonelli
  {
    id: "monaco",
    round: 6,
    name: "Monaco Grand Prix",
    circuit: "Circuit de Monaco",
    location: "Monte Carlo",
    country: "Monaco",
    date: "2026-06-05",
    endDate: "2026-06-07",
    status: "completed",
    isSprint: false,
    isSaturday: false,
    trackId: "monaco",
    winner: "Kimi Antonelli",
    fastestLap: "Kimi Antonelli",
    polePosition: "Kimi Antonelli",
    sessions: [],
    circuitSvg: "/circuits/Monaco.svg",
  },

  // R7 — Barcelona-Catalunya
  // Winner: Lewis Hamilton | Pole: George Russell | FL: Lewis Hamilton
  {
    id: "barcelona",
    round: 7,
    name: "Barcelona-Catalunya Grand Prix",
    circuit: "Circuit de Barcelona-Catalunya",
    location: "Barcelona",
    country: "Spain",
    date: "2026-06-12",
    endDate: "2026-06-14",
    status: "completed",
    isSprint: false,
    isSaturday: false,
    trackId: "barcelona",
    winner: "Lewis Hamilton",
    fastestLap: "Lewis Hamilton",
    polePosition: "George Russell",
    sessions: [],
    circuitSvg: "/circuits/Barcelona.svg",
  },

  // R8 — Austria
  // Winner: George Russell | Pole: George Russell | FL: Kimi Antonelli
  {
    id: "austria",
    round: 8,
    name: "Austrian Grand Prix",
    circuit: "Red Bull Ring",
    location: "Spielberg",
    country: "Austria",
    date: "2026-06-26",
    endDate: "2026-06-28",
    status: "completed",
    isSprint: false,
    isSaturday: false,
    trackId: "red-bull-ring",
    winner: "George Russell",
    fastestLap: "Kimi Antonelli",
    polePosition: "George Russell",
    sessions: [],
    circuitSvg: "/circuits/Austria.svg",
  },

  // R9 — Great Britain (Sprint)
  // Winner: Charles Leclerc | Pole: Kimi Antonelli | FL: Kimi Antonelli
  {
    id: "britain",
    round: 9,
    name: "British Grand Prix",
    circuit: "Silverstone Circuit",
    location: "Silverstone",
    country: "United Kingdom",
    date: "2026-07-03",
    endDate: "2026-07-05",
    status: "completed",
    isSprint: true,
    isSaturday: false,
    trackId: "silverstone",
    winner: "Charles Leclerc",
    fastestLap: "Kimi Antonelli",
    polePosition: "Kimi Antonelli",
    sessions: [],
    circuitSvg: "/circuits/Britian.svg",
  },

  // R10 — Belgium
  // Winner: Kimi Antonelli | Pole: Kimi Antonelli | FL: Lando Norris
  {
    id: "belgium",
    round: 10,
    name: "Belgian Grand Prix",
    circuit: "Circuit de Spa-Francorchamps",
    location: "Spa",
    country: "Belgium",
    date: "2026-07-17",
    endDate: "2026-07-19",
    status: "completed",
    isSprint: false,
    isSaturday: false,
    trackId: "spa",
    winner: "Kimi Antonelli",
    fastestLap: "Lando Norris",
    polePosition: "Kimi Antonelli",
    sessions: [],
    circuitSvg: "/circuits/Belgium.svg",
  },

  // R11 — Hungary
  // Winner: Lando Norris | Pole: Lando Norris | FL: Charles Leclerc
  {
    id: "hungary",
    round: 11,
    name: "Hungarian Grand Prix",
    circuit: "Hungaroring",
    location: "Budapest",
    country: "Hungary",
    date: "2026-07-24",
    endDate: "2026-07-26",
    status: "completed",
    isSprint: false,
    isSaturday: false,
    trackId: "hungaroring",
    winner: "Lando Norris",
    fastestLap: "Charles Leclerc",
    polePosition: "Lando Norris",
    sessions: [],
    circuitSvg: "/circuits/Hungary.svg",
  },

  // R12 — Netherlands (Sprint)
  // Winner: Lando Norris | Pole: Lando Norris | FL: Charles Leclerc
  {
    id: "netherlands",
    round: 12,
    name: "Dutch Grand Prix",
    circuit: "Circuit Zandvoort",
    location: "Zandvoort",
    country: "Netherlands",
    date: "2026-08-21",
    endDate: "2026-08-23",
    status: "completed",
    isSprint: true,
    isSaturday: false,
    trackId: "zandvoort",
    winner: "Lando Norris",
    fastestLap: "Charles Leclerc",
    polePosition: "Lando Norris",
    sessions: [],
    circuitSvg: "/circuits/Zandvoort.svg",
  },

  // R13 — Italy
  // Winner: Kimi Antonelli | Pole: Pierre Gasly | FL: Kimi Antonelli
  {
    id: "italy",
    round: 13,
    name: "Italian Grand Prix",
    circuit: "Autodromo Nazionale Monza",
    location: "Monza",
    country: "Italy",
    date: "2026-09-04",
    endDate: "2026-09-06",
    status: "completed",
    isSprint: false,
    isSaturday: false,
    trackId: "monza",
    winner: "Kimi Antonelli",
    fastestLap: "Kimi Antonelli",
    polePosition: "Pierre Gasly",
    sessions: [],
    circuitSvg: "/circuits/Monza.svg",
  },

  // R14 — Spain (Madrid)
  // Winner: Kimi Antonelli | Pole: Lando Norris | FL: George Russell
  {
    id: "spain",
    round: 14,
    name: "Spanish Grand Prix",
    circuit: "Madring Circuit",
    location: "Madrid",
    country: "Spain",
    date: "2026-09-11",
    endDate: "2026-09-13",
    status: "completed",
    isSprint: false,
    isSaturday: false,
    trackId: "madrid",
    winner: "Kimi Antonelli",
    fastestLap: "George Russell",
    polePosition: "Lando Norris",
    sessions: [],
    circuitSvg: "/circuits/Madrid.svg",
  },

  // R15 — Azerbaijan (Saturday race)
  // Winner: George Russell | Pole: George Russell | FL: George Russell
  {
    id: "azerbaijan",
    round: 15,
    name: "Azerbaijan Grand Prix",
    circuit: "Baku City Circuit",
    location: "Baku",
    country: "Azerbaijan",
    date: "2026-09-24",
    endDate: "2026-09-26",
    status: "completed",
    isSprint: false,
    isSaturday: true,
    trackId: "baku",
    winner: "George Russell",
    fastestLap: "George Russell",
    polePosition: "George Russell",
    sessions: [],
    circuitSvg: "/circuits/Azerbaijan.svg",
  },

  // R16 — Bahrain (relocated to Sepang, Malaysia)
  // Winner: Max Verstappen | Pole: Max Verstappen | FL: Max Verstappen
  {
    id: "bahrain-malaysia",
    round: 16,
    name: "Bahrain Grand Prix",
    circuit: "Sepang International Circuit",
    location: "Sepang",
    country: "Malaysia",
    date: "2026-10-02",
    endDate: "2026-10-04",
    status: "completed",
    isSprint: false,
    isSaturday: false,
    trackId: "sepang",
    winner: "Max Verstappen",
    fastestLap: "Max Verstappen",
    polePosition: "Max Verstappen",
    sessions: [],
    circuitSvg: "/circuits/RaceCircuitSepang.svg",
  },

  // R17 — Singapore (Sprint)
  // Winner: Max Verstappen | Pole: Max Verstappen | FL: Charles Leclerc
  {
    id: "singapore",
    round: 17,
    name: "Singapore Grand Prix",
    circuit: "Marina Bay Street Circuit",
    location: "Singapore",
    country: "Singapore",
    date: "2026-10-09",
    endDate: "2026-10-11",
    status: "completed",
    isSprint: true,
    isSaturday: false,
    trackId: "singapore",
    winner: "Max Verstappen",
    fastestLap: "Charles Leclerc",
    polePosition: "Max Verstappen",
    sessions: [],
    circuitSvg: "/circuits/Singapore.svg",
  },

  // R18 — United States
  // Winner: Kimi Antonelli
  {
    id: "united-states",
    round: 18,
    name: "United States Grand Prix",
    circuit: "Circuit of the Americas",
    location: "Austin",
    country: "USA",
    date: "2026-10-23",
    endDate: "2026-10-25",
    status: "completed",
    isSprint: false,
    isSaturday: false,
    trackId: "cota",
    winner: "Kimi Antonelli",
    sessions: [],
    circuitSvg: "/circuits/COTA.svg",
  },

  // R19 — Mexico City
  // Winner: Max Verstappen | Pole: Lewis Hamilton | FL: Lewis Hamilton
  {
    id: "mexico",
    round: 19,
    name: "Mexico City Grand Prix",
    circuit: "Autódromo Hermanos Rodríguez",
    location: "Mexico City",
    country: "Mexico",
    date: "2026-10-30",
    endDate: "2026-11-01",
    status: "completed",
    isSprint: false,
    isSaturday: false,
    trackId: "mexico-city",
    winner: "Max Verstappen",
    fastestLap: "Lewis Hamilton",
    polePosition: "Lewis Hamilton",
    sessions: [],
    circuitSvg: "/circuits/Mexico.svg",
  },

  // R20 — Brazil
  // Winner: Lando Norris | Pole: Lando Norris | FL: Kimi Antonelli
  {
    id: "brazil",
    round: 20,
    name: "Brazilian Grand Prix",
    circuit: "Autódromo José Carlos Pace",
    location: "São Paulo",
    country: "Brazil",
    date: "2026-11-06",
    endDate: "2026-11-08",
    status: "completed",
    isSprint: false,
    isSaturday: false,
    trackId: "interlagos",
    winner: "Lando Norris",
    fastestLap: "Kimi Antonelli",
    polePosition: "Lando Norris",
    sessions: [],
    circuitSvg: "/circuits/Brazil.svg",
  },

  // R21 — Las Vegas (Saturday race)
  // Winner: Max Verstappen | Pole: Max Verstappen | FL: Liam Lawson
  {
    id: "las-vegas",
    round: 21,
    name: "Las Vegas Grand Prix",
    circuit: "Las Vegas Strip Circuit",
    location: "Las Vegas",
    country: "USA",
    date: "2026-11-19",
    endDate: "2026-11-21",
    status: "completed",
    isSprint: false,
    isSaturday: true,
    trackId: "las-vegas",
    winner: "Max Verstappen",
    fastestLap: "Liam Lawson",
    polePosition: "Max Verstappen",
    sessions: [],
    circuitSvg: "/circuits/Las-Vegas.svg",
  },

  // R22 — Qatar
  // Winner: Kimi Antonelli | Pole: George Russell | FL: Kimi Antonelli
  {
    id: "qatar",
    round: 22,
    name: "Qatar Grand Prix",
    circuit: "Lusail International Circuit",
    location: "Lusail",
    country: "Qatar",
    date: "2026-11-27",
    endDate: "2026-11-29",
    status: "completed",
    isSprint: false,
    isSaturday: false,
    trackId: "losail",
    winner: "Kimi Antonelli",
    fastestLap: "Kimi Antonelli",
    polePosition: "George Russell",
    sessions: [],
    circuitSvg: "/circuits/Qatar.svg",
  },

  // R23 — Abu Dhabi
  // Winner: Max Verstappen | Pole: Isack Hadjar | FL: Max Verstappen
  {
    id: "abu-dhabi",
    round: 23,
    name: "Abu Dhabi Grand Prix",
    circuit: "Yas Marina Circuit",
    location: "Abu Dhabi",
    country: "UAE",
    date: "2026-12-04",
    endDate: "2026-12-06",
    status: "completed",
    isSprint: false,
    isSaturday: false,
    trackId: "yas-marina",
    winner: "Max Verstappen",
    fastestLap: "Max Verstappen",
    polePosition: "Isack Hadjar",
    sessions: [],
    circuitSvg: "/circuits/Abu-Dhabi.svg",
  },
];

export const getRaceById = (id: string): Race | undefined =>
  races.find((r) => r.id === id);

export const getNextRace = (): Race | undefined =>
  races.find((r) => r.status === "upcoming");

export const getCompletedRaces = (): Race[] =>
  races.filter((r) => r.status === "completed");

export const getUpcomingRaces = (): Race[] =>
  races.filter((r) => r.status === "upcoming");

export const getCancelledRaces = (): Race[] =>
  races.filter((r) => r.status === "cancelled");

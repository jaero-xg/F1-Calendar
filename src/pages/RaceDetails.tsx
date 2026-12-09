import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  MapPin,
  Calendar,
  Trophy,
  Zap,
  Flag,
  Timer,
  ChevronRight,
  Gauge,
  Route,
  Mountain,
  Hash,
  CalendarDays,
  CircleDot,
  Activity,
} from "lucide-react";

import { getRaceById } from "../data/races";
import { getTrackById } from "../data/tracks";
import SessionTimeline from "../components/SessionTimeline";
import "flag-icons/css/flag-icons.min.css";

/* ═══════════════════════════════════════════════════════════════
   COUNTRY FLAGS
   ═══════════════════════════════════════════════════════════════ */

const countryCodes: Record<string, string> = {
  Bahrain: "bh",
  "Saudi Arabia": "sa",
  Australia: "au",
  China: "cn",
  Japan: "jp",
  "United States": "us",
  USA: "us",
  Canada: "ca",
  Monaco: "mc",
  Spain: "es",
  Austria: "at",
  "United Kingdom": "gb",
  Britain: "gb",
  Belgium: "be",
  Hungary: "hu",
  Netherlands: "nl",
  Italy: "it",
  Azerbaijan: "az",
  Malaysia: "my",
  Singapore: "sg",
  Mexico: "mx",
  Brazil: "br",
  Qatar: "qa",
  "United Arab Emirates": "ae",
  UAE: "ae",
};

function CountryFlag({ country }: { country: string }) {
  const code = countryCodes[country] || "un";

  return (
    <span
      className={`fi fi-${code} inline-block shrink-0 rounded-[2px] shadow-sm`}
      role="img"
      aria-label={`${country} flag`}
      title={country}
      style={{
        width: "24px",
        height: "16px",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    />
  );
}

/* ═══════════════════════════════════════════════════════════════
   STATUS STYLES
   ═══════════════════════════════════════════════════════════════ */

const statusStyles: Record<string, string> = {
  completed: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
  upcoming: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  live: "bg-f1-accent/10 text-f1-accent border-f1-accent/30",
  cancelled: "bg-red-500/10 text-red-500 border-red-500/20",
};

const statusLabels: Record<string, string> = {
  completed: "Finished",
  upcoming: "Upcoming",
  live: "Live",
  cancelled: "Cancelled",
};

/* ═══════════════════════════════════════════════════════════════
   MAIN PAGE
   ═══════════════════════════════════════════════════════════════ */

export default function RaceDetails() {
  const { id } = useParams<{ id: string }>();

  const race = getRaceById(id || "");
  const track = race ? getTrackById(race.trackId) : undefined;

  if (!race) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-f1-text mb-4">
            Race Not Found
          </h2>

          <Link
            to="/calendar"
            className="text-f1-accent hover:underline text-sm"
          >
            Back to Calendar
          </Link>
        </div>
      </div>
    );
  }

  const isCompleted = race.status === "completed";
  const isCancelled = race.status === "cancelled";
  const isLive = race.status === "live";

  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });

  const trackStats = track
    ? [
        {
          label: "Circuit Length",
          value: track.length,
          icon: Route,
        },
        {
          label: "Race Distance",
          value: `${track.laps} Laps`,
          icon: Gauge,
        },
        {
          label: "Number of Turns",
          value: track.turns,
          icon: Activity,
        },
        {
          label: "DRS Zones",
          value: track.drsZones,
          icon: Zap,
        },
        {
          label: "Lap Record",
          value: track.lapRecord,
          icon: Timer,
        },
      ]
    : [];

  return (
    <div className="py-4 sm:py-6 md:py-8 lg:py-10 border-b border-f1-border">
      <div className="page-container">
        {/* BACK NAVIGATION */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Link
            to="/calendar"
            className="inline-flex items-center gap-1.5 text-[11px] sm:text-sm text-f1-muted hover:text-f1-text transition-colors mb-4 sm:mb-6"
          >
            <ArrowLeft size={15} />
            Back to Calendar
          </Link>
        </motion.div>

        {/* RACE HERO */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 sm:mb-8 md:mb-10"
        >
          <div className="border border-f1-border overflow-hidden rounded-xl bg-f1-card">
            <div className="p-4 sm:p-6 md:p-8">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-f1-accent">
                  Round {String(race.round).padStart(2, "0")}
                </span>

                <span className="text-f1-border">·</span>

                {race.isSprint && (
                  <span className="flex items-center gap-1 px-2 py-1 bg-orange-500/10 text-orange-600 text-[9px] font-medium uppercase tracking-wider rounded">
                    <Zap size={10} />
                    Sprint Weekend
                  </span>
                )}

                <span
                  className={`px-2 py-1 text-[9px] font-medium uppercase tracking-wider border rounded ${statusStyles[race.status]}`}
                >
                  {statusLabels[race.status] || race.status}
                </span>
              </div>

              <h1 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-f1-text leading-tight mb-4">
                {race.name}
              </h1>

              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-6 text-xs sm:text-sm text-f1-muted">
                <div className="flex items-center gap-2">
                  <CountryFlag country={race.country} />
                  <span className="font-medium text-f1-text">
                    {race.country}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <MapPin size={14} className="shrink-0" />
                  <span>
                    {race.circuit}, {race.location}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Calendar size={14} className="shrink-0" />
                  <span>{formatDate(race.date)}</span>
                </div>
              </div>

              {/* CANCELLED NOTICE */}
              {isCancelled && (
                <div className="mt-6 p-4 border border-red-500/20 bg-red-500/5 rounded-lg">
                  <div className="flex items-center gap-2 text-red-500 mb-1">
                    <CircleDot size={14} />
                    <span className="font-mono text-[10px] uppercase tracking-widest font-bold">
                      Race Cancelled
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-f1-muted leading-relaxed">
                    {race.cancellationReason || "This race has been cancelled."}
                  </p>
                </div>
              )}

              {/* LIVE NOTICE */}
              {isLive && (
                <div className="mt-6 p-4 border border-f1-accent/20 bg-f1-accent/5 rounded-lg">
                  <div className="flex items-center gap-2 text-f1-accent">
                    <span className="w-2 h-2 rounded-full bg-f1-accent animate-pulse" />
                    <span className="font-mono text-[10px] uppercase tracking-widest font-bold">
                      Race Weekend In Progress
                    </span>
                  </div>
                </div>
              )}

              {/* COMPLETED RACE RESULTS */}
              {isCompleted && (
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-px bg-f1-border overflow-hidden rounded-lg">
                  <div className="bg-f1-card p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Trophy size={14} className="text-f1-gold" />
                      <span className="font-mono text-[10px] uppercase tracking-widest text-f1-gold">
                        Race Winner
                      </span>
                    </div>

                    <p className="font-display text-lg sm:text-xl font-bold text-f1-text truncate">
                      {race.winner || "Not available"}
                    </p>
                  </div>

                  <div className="bg-f1-card p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Flag size={14} className="text-purple-500" />
                      <span className="font-mono text-[10px] uppercase tracking-widest text-purple-500">
                        Pole Position
                      </span>
                    </div>

                    <p className="font-display text-lg sm:text-xl font-bold text-f1-text truncate">
                      {race.polePosition || "Not available"}
                    </p>
                  </div>

                  <div className="bg-f1-card p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Timer size={14} className="text-f1-accent" />
                      <span className="font-mono text-[10px] uppercase tracking-widest text-f1-accent">
                        Fastest Lap
                      </span>
                    </div>

                    <p className="font-display text-lg sm:text-xl font-bold text-f1-text truncate">
                      {race.fastestLap || "Not available"}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.section>

        {/* MAIN CONTENT */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] xl:grid-cols-[1fr_360px] gap-6 md:gap-8">
          {/* LEFT COLUMN */}
          <div className="min-w-0">
            {/* SESSION SCHEDULE */}
            <section className="mb-8 sm:mb-10">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-4 h-0.5 bg-f1-accent" />
                <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-f1-accent">
                  Weekend
                </span>
              </div>

              <div className="flex items-end justify-between gap-3 mb-5">
                <h2 className="font-display text-xl sm:text-2xl font-extrabold uppercase tracking-wide text-f1-text">
                  Session Schedule
                </h2>

                <span className="font-mono text-[10px] text-f1-muted shrink-0">
                  {race.sessions.length} Sessions
                </span>
              </div>

              {race.sessions.length > 0 ? (
                <SessionTimeline sessions={race.sessions} />
              ) : (
                <div className="border border-f1-border rounded-xl p-6 text-center">
                  <CalendarDays
                    size={24}
                    className="mx-auto mb-2 text-f1-muted opacity-40"
                  />

                  <p className="text-sm text-f1-muted">
                    No session schedule available.
                  </p>
                </div>
              )}
            </section>

            {/* CIRCUIT LAYOUT */}
            {track && (
              <section className="mb-8 sm:mb-10">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-4 h-0.5 bg-f1-accent" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-f1-accent">
                    Circuit Overview
                  </span>
                </div>

                <div className="flex items-end justify-between gap-3 mb-5">
                  <h2 className="font-display text-xl sm:text-2xl font-extrabold uppercase tracking-wide text-f1-text">
                    Track Layout
                  </h2>

                  <Link
                    to={`/track/${track.id}`}
                    className="flex items-center gap-1 text-[10px] sm:text-xs text-f1-accent hover:gap-2 transition-all shrink-0"
                  >
                    Full Details
                    <ChevronRight size={13} />
                  </Link>
                </div>

                <div className="border border-f1-border rounded-xl overflow-hidden bg-f1-card">
                  <div className="p-4 sm:p-6 md:p-8 min-h-[230px] sm:min-h-[300px] flex items-center justify-center bg-f1-surface/10">
                    {track.circuitSvg ? (
                      <img
                        src={track.circuitSvg}
                        alt={`${track.name} circuit layout`}
                        className="w-full max-h-[280px] sm:max-h-[340px] object-contain brightness-0 opacity-70"
                      />
                    ) : (
                      <div className="flex flex-col items-center gap-2 text-f1-muted">
                        <MapPin size={28} className="opacity-40" />
                        <span className="font-mono text-[10px] uppercase tracking-widest">
                          Circuit layout unavailable
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="border-t border-f1-border p-4 sm:p-5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <h3 className="font-display text-base sm:text-lg font-extrabold uppercase text-f1-text">
                          {track.name}
                        </h3>

                        <p className="text-[11px] sm:text-xs text-f1-muted mt-1">
                          {track.location}, {track.country}
                        </p>
                      </div>

                      <CountryFlag country={track.country} />
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* RACE INFORMATION */}
            <section>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-4 h-0.5 bg-f1-accent" />
                <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-f1-accent">
                  Race Information
                </span>
              </div>

              <h2 className="font-display text-xl sm:text-2xl font-extrabold uppercase tracking-wide text-f1-text mb-5">
                Weekend Details
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="border border-f1-border rounded-lg p-4 bg-f1-card">
                  <div className="flex items-center gap-2 mb-2 text-f1-muted">
                    <Calendar size={14} />
                    <span className="font-mono text-[9px] uppercase tracking-widest">
                      Race Date
                    </span>
                  </div>

                  <p className="text-sm font-semibold text-f1-text">
                    {formatDate(race.date)}
                  </p>
                </div>

                <div className="border border-f1-border rounded-lg p-4 bg-f1-card">
                  <div className="flex items-center gap-2 mb-2 text-f1-muted">
                    <Hash size={14} />
                    <span className="font-mono text-[9px] uppercase tracking-widest">
                      Championship Round
                    </span>
                  </div>

                  <p className="text-sm font-semibold text-f1-text">
                    Round {String(race.round).padStart(2, "0")}
                  </p>
                </div>

                <div className="border border-f1-border rounded-lg p-4 bg-f1-card">
                  <div className="flex items-center gap-2 mb-2 text-f1-muted">
                    <Flag size={14} />
                    <span className="font-mono text-[9px] uppercase tracking-widest">
                      Country
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <CountryFlag country={race.country} />
                    <p className="text-sm font-semibold text-f1-text">
                      {race.country}
                    </p>
                  </div>
                </div>

                <div className="border border-f1-border rounded-lg p-4 bg-f1-card">
                  <div className="flex items-center gap-2 mb-2 text-f1-muted">
                    <Zap size={14} />
                    <span className="font-mono text-[9px] uppercase tracking-widest">
                      Weekend Format
                    </span>
                  </div>

                  <p className="text-sm font-semibold text-f1-text">
                    {race.isSprint ? "Sprint Weekend" : "Standard Weekend"}
                  </p>
                </div>
              </div>
            </section>
          </div>

          {/* RIGHT COLUMN */}
          <aside className="min-w-0">
            {track && (
              <>
                {/* CIRCUIT STATISTICS */}
                <section className="mb-6">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-4 h-0.5 bg-f1-accent" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-f1-accent">
                      Circuit Data
                    </span>
                  </div>

                  <h2 className="font-display text-xl sm:text-2xl font-extrabold uppercase tracking-wide text-f1-text mb-5">
                    Track Statistics
                  </h2>

                  <div className="border border-f1-border rounded-xl overflow-hidden bg-f1-card">
                    <div className="p-4 border-b border-f1-border">
                      <p className="font-display text-lg font-extrabold uppercase text-f1-text">
                        {track.name}
                      </p>

                      <p className="text-[11px] text-f1-muted mt-1">
                        {track.location}, {track.country}
                      </p>
                    </div>

                    <div className="p-4">
                      <div className="flex flex-col divide-y divide-f1-border/40">
                        {trackStats.map(({ label, value, icon: Icon }) => (
                          <div
                            key={label}
                            className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                          >
                            <div className="flex items-center gap-2 text-f1-muted">
                              <Icon size={13} className="shrink-0" />
                              <span className="text-[11px]">{label}</span>
                            </div>

                            <span className="font-mono text-xs font-semibold text-f1-text text-right tabular-nums">
                              {value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Link
                      to={`/track/${track.id}`}
                      className="flex items-center justify-between px-4 py-3 border-t border-f1-border text-xs text-f1-accent hover:bg-f1-surface/30 transition-colors"
                    >
                      <span>Explore Circuit</span>
                      <ChevronRight size={14} />
                    </Link>
                  </div>
                </section>

                {/* CIRCUIT DETAILS */}
                <section className="border border-f1-border rounded-xl overflow-hidden bg-f1-card">
                  <div className="p-4 border-b border-f1-border">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-3 h-0.5 bg-f1-accent" />
                      <span className="font-mono text-[9px] uppercase tracking-widest text-f1-accent">
                        Venue
                      </span>
                    </div>

                    <h3 className="font-display text-base font-extrabold uppercase text-f1-text">
                      Circuit Details
                    </h3>
                  </div>

                  <div className="p-4 space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 flex items-center justify-center bg-f1-surface rounded-lg">
                        <CalendarDays size={14} className="text-f1-muted" />
                      </div>

                      <div>
                        <p className="font-mono text-[9px] uppercase tracking-widest text-f1-muted">
                          First Grand Prix
                        </p>

                        <p className="text-sm font-semibold text-f1-text">
                          {track.firstGrandPrix}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 flex items-center justify-center bg-f1-surface rounded-lg">
                        <MapPin size={14} className="text-f1-muted" />
                      </div>

                      <div>
                        <p className="font-mono text-[9px] uppercase tracking-widest text-f1-muted">
                          Location
                        </p>

                        <p className="text-sm font-semibold text-f1-text">
                          {track.location}, {track.country}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 flex items-center justify-center bg-f1-surface rounded-lg">
                        <Mountain size={14} className="text-f1-muted" />
                      </div>

                      <div>
                        <p className="font-mono text-[9px] uppercase tracking-widest text-f1-muted">
                          Elevation
                        </p>

                        <p className="text-sm font-semibold text-f1-text">
                          {track.elevation}
                        </p>
                      </div>
                    </div>
                  </div>
                </section>
              </>
            )}

            {!track && (
              <div className="border border-f1-border rounded-xl p-5 text-center">
                <MapPin
                  size={24}
                  className="mx-auto mb-2 text-f1-muted opacity-40"
                />

                <p className="text-xs text-f1-muted">
                  Circuit information is currently unavailable.
                </p>
              </div>
            )}
          </aside>
        </div>

        {/* BOTTOM NAVIGATION */}
        <div className="mt-8 sm:mt-10 pt-5 border-t border-f1-border flex items-center justify-between gap-3">
          <Link
            to="/calendar"
            className="inline-flex items-center gap-2 text-xs text-f1-muted hover:text-f1-accent transition-colors"
          >
            <ArrowLeft size={14} />
            All Races
          </Link>

          {track && (
            <Link
              to={`/track/${track.id}`}
              className="inline-flex items-center gap-2 text-xs text-f1-accent hover:gap-3 transition-all"
            >
              View Circuit
              <ChevronRight size={14} />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  MapPin,
  Ruler,
  CornerRightUp,
  Clock,
  Mountain,
  Route,
  Gauge,
  CalendarDays,
  Timer,
  Zap,
  Trophy,
  Activity,
} from "lucide-react";
import { getTrackById } from "../data/tracks";
import "flag-icons/css/flag-icons.min.css";

export default function TrackDetails() {
  const { id } = useParams<{ id: string }>();
  const track = getTrackById(id || "");

  if (!track) {
    return (
      <div className="min-h-screen flex items-center justify-center px-3">
        <div className="text-center">
          <h2 className="font-display text-xl sm:text-2xl md:text-3xl font-extrabold uppercase text-f1-text mb-4">
            Track Not Found
          </h2>

          <Link to="/tracks" className="text-f1-accent hover:underline text-sm">
            Back to Tracks
          </Link>
        </div>
      </div>
    );
  }

  const hasSectorTimes = track.sectorTimes.length > 0;

  const circuitStats = [
    {
      label: "Circuit Length",
      value: track.length,
      icon: Ruler,
    },
    {
      label: "Number of Turns",
      value: track.turns,
      icon: CornerRightUp,
    },
    {
      label: "DRS Zones",
      value: track.drsZones,
      icon: Zap,
    },
    {
      label: "Race Laps",
      value: track.laps,
      icon: Gauge,
    },
  ];

  const technicalDetails = [
    {
      label: "First Grand Prix",
      value: track.firstGrandPrix,
      icon: CalendarDays,
    },
    {
      label: "Lap Record",
      value: track.lapRecord,
      icon: Timer,
    },
    {
      label: "Record Holder",
      value: track.lapRecordHolder,
      icon: Trophy,
    },
    {
      label: "Elevation",
      value: track.elevation,
      icon: Mountain,
    },
    {
      label: "Circuit Type",
      value: track.type,
      icon: Route,
      capitalize: true,
    },
  ];

  const sortedSectorTimes = [...track.sectorTimes].sort(
    (a, b) => a.sector - b.sector,
  );

  return (
    <div className="py-4 sm:py-6 md:py-8 lg:py-10 border-b border-f1-border">
      <div className="page-container">
        {/* BACK NAVIGATION */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Link
            to="/tracks"
            className="inline-flex items-center gap-1.5 text-[11px] sm:text-sm text-f1-muted hover:text-f1-text transition-colors mb-4 sm:mb-6"
          >
            <ArrowLeft size={15} />
            Back to Tracks
          </Link>
        </motion.div>

        {/* TRACK HEADER */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 sm:mb-8 md:mb-10"
        >
          <div className="border border-f1-border overflow-hidden rounded-xl bg-f1-card">
            <div className="h-1 bg-f1-accent" />

            <div className="p-4 sm:p-6 md:p-8">
              {/* META INFORMATION */}
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span
                  className={`px-2 py-1 text-[9px] sm:text-[10px] font-medium uppercase tracking-wider rounded ${
                    track.type === "street"
                      ? "bg-purple-500/10 text-purple-500"
                      : track.type === "permanent"
                        ? "bg-blue-500/10 text-blue-500"
                        : "bg-orange-500/10 text-orange-500"
                  }`}
                >
                  {track.type} Circuit
                </span>

                <span className="text-f1-border">·</span>

                <span className="font-mono text-[10px] uppercase tracking-widest text-f1-accent">
                  Established {track.firstGrandPrix}
                </span>
              </div>

              {/* TRACK NAME */}
              <div className="flex items-start gap-3 sm:gap-4 mb-3">
                <span
                  className={`fi fi-${track.countryCode.toLowerCase()} text-3xl sm:text-4xl md:text-5xl shrink-0`}
                />

                <div className="min-w-0">
                  <h1 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-f1-text leading-tight">
                    {track.name}
                  </h1>

                  <p className="text-xs sm:text-sm text-f1-muted mt-1">
                    {track.circuit}
                  </p>
                </div>
              </div>

              {/* LOCATION */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-f1-muted mb-4 sm:mb-6">
                <span className="flex items-center gap-2">
                  <MapPin size={14} className="shrink-0" />
                  {track.location}, {track.country}
                </span>

                <span className="flex items-center gap-2 capitalize">
                  <Route size={14} className="shrink-0" />
                  {track.type} Circuit
                </span>
              </div>

              {/* DESCRIPTION */}
              <p className="text-xs sm:text-sm text-f1-muted max-w-4xl leading-relaxed mb-6 sm:mb-8">
                {track.description}
              </p>

              {/* PRIMARY STATISTICS */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-f1-border rounded-lg overflow-hidden">
                {circuitStats.map(({ label, value, icon: Icon }, i) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="bg-f1-card p-3 sm:p-4"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Icon size={14} className="text-f1-accent shrink-0" />

                      <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-wider text-f1-muted">
                        {label}
                      </span>
                    </div>

                    <p className="font-display text-lg sm:text-xl md:text-2xl font-bold text-f1-text">
                      {value}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        {/* CIRCUIT LAYOUT */}
        <section className="mb-6 sm:mb-8 md:mb-10">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-4 h-0.5 bg-f1-accent" />

            <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-f1-accent">
              Circuit Overview
            </span>
          </div>

          <div className="flex items-end justify-between gap-3 mb-5">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-extrabold uppercase tracking-wide text-f1-text">
                Track Layout
              </h2>

              <p className="text-[11px] sm:text-xs text-f1-muted mt-1">
                {track.circuit}
              </p>
            </div>
          </div>

          <div className="border border-f1-border rounded-xl overflow-hidden bg-f1-card">
            <div className="min-h-[240px] sm:min-h-[340px] md:min-h-[420px] flex items-center justify-center p-5 sm:p-8 md:p-10 bg-f1-surface/10">
              {track.circuitSvg ? (
                <img
                  src={track.circuitSvg}
                  alt={`${track.name} circuit layout`}
                  className="w-full max-h-[360px] object-contain"
                  style={{
                    filter: "brightness(0)",
                    opacity: 0.8,
                  }}
                />
              ) : (
                <div className="flex flex-col items-center gap-2 text-f1-muted">
                  <Route size={32} className="opacity-40" />

                  <span className="font-mono text-[10px] uppercase tracking-widest">
                    Circuit Layout Unavailable
                  </span>
                </div>
              )}
            </div>

            <div className="border-t border-f1-border p-4 sm:p-5">
              <div className="flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <h3 className="font-display text-base sm:text-lg font-extrabold uppercase text-f1-text">
                    {track.name}
                  </h3>

                  <p className="text-[11px] sm:text-xs text-f1-muted mt-1">
                    {track.location}, {track.country}
                  </p>
                </div>

                <span
                  className={`fi fi-${track.countryCode.toLowerCase()} text-2xl shrink-0`}
                />
              </div>
            </div>
          </div>
        </section>

        {/* TECHNICAL INFORMATION */}
        <section className="mb-6 sm:mb-8 md:mb-10">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-4 h-0.5 bg-f1-accent" />

            <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-f1-accent">
              Circuit Data
            </span>
          </div>

          <h2 className="font-display text-xl sm:text-2xl font-extrabold uppercase tracking-wide text-f1-text mb-5">
            Technical Information
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {technicalDetails.map(
              ({ label, value, icon: Icon, capitalize }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="border border-f1-border rounded-lg p-4 bg-f1-card"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-f1-surface">
                      <Icon size={15} className="text-f1-accent" />
                    </div>

                    <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-widest text-f1-muted">
                      {label}
                    </span>
                  </div>

                  <p
                    className={`font-display text-base sm:text-lg font-bold text-f1-text ${
                      capitalize ? "capitalize" : ""
                    }`}
                  >
                    {value}
                  </p>
                </motion.div>
              ),
            )}
          </div>
        </section>

        {/* CIRCUIT SECTOR RECORDS */}
        <section>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-4 h-0.5 bg-f1-accent" />

            <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-f1-accent">
              Performance
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-5">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-extrabold uppercase tracking-wide text-f1-text">
                Circuit Sector Records
              </h2>

              <p className="text-[11px] sm:text-xs text-f1-muted mt-1">
                Best recorded sector times and their respective drivers.
              </p>
            </div>

            <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-widest text-f1-muted border border-f1-border rounded-md px-2.5 py-1.5 w-fit">
              Historical Records
            </span>
          </div>

          {hasSectorTimes ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
              {sortedSectorTimes.map((sector, i) => (
                <motion.div
                  key={sector.sector}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="relative border border-f1-border bg-f1-card p-4 sm:p-5 rounded-lg overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-full h-0.5 bg-f1-accent opacity-70" />

                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-2">
                      <Activity size={14} className="text-f1-accent" />

                      <span className="font-mono text-[10px] uppercase tracking-widest text-f1-accent">
                        Sector {sector.sector}
                      </span>
                    </div>

                    <span className="text-[9px] font-mono text-f1-muted uppercase">
                      Record
                    </span>
                  </div>

                  <p className="font-display text-2xl sm:text-3xl font-extrabold text-f1-text mb-3 tabular-nums">
                    {sector.bestTime}
                  </p>

                  <div className="border-t border-f1-border pt-3">
                    <p className="text-xs sm:text-sm font-semibold text-f1-text">
                      {sector.driver}
                    </p>

                    {(sector.year || sector.session) && (
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mt-2">
                        {sector.year && (
                          <span className="text-[10px] font-mono text-f1-muted">
                            {sector.year}
                          </span>
                        )}

                        {sector.year && sector.session && (
                          <span className="text-f1-border">·</span>
                        )}

                        {sector.session && (
                          <span className="text-[10px] font-mono text-f1-muted">
                            {sector.session}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="border border-f1-border rounded-xl bg-f1-card p-6 sm:p-8 text-center">
              <Clock
                size={28}
                className="mx-auto mb-3 text-f1-muted opacity-40"
              />

              <h3 className="font-display text-sm sm:text-base font-bold uppercase text-f1-text mb-1">
                Sector Records Unavailable
              </h3>

              <p className="text-xs text-f1-muted max-w-md mx-auto leading-relaxed">
                Verified sector record information has not yet been added for
                this circuit.
              </p>
            </div>
          )}

          <p className="text-[10px] text-f1-muted mt-3 leading-relaxed">
            Sector records are based on available historical session timing
            data. Record years and session details are displayed when available.
          </p>
        </section>

        {/* BOTTOM NAVIGATION */}
        <div className="mt-8 sm:mt-10 pt-5 border-t border-f1-border">
          <Link
            to="/tracks"
            className="inline-flex items-center gap-2 text-xs text-f1-muted hover:text-f1-accent transition-colors"
          >
            <ArrowLeft size={14} />
            Back to All Tracks
          </Link>
        </div>
      </div>
    </div>
  );
}

import { motion } from "framer-motion";
import { Clock, CheckCircle2, Circle, Flag, Zap, Timer } from "lucide-react";
import { Session } from "../types";

interface SessionTimelineProps {
  sessions: Session[];
}

export default function SessionTimeline({ sessions }: SessionTimelineProps) {
  const getSessionIcon = (type: string) => {
    if (type === "Race") return Flag;
    if (type.includes("Sprint")) return Zap;
    if (type === "Qualifying") return Timer;
    return Clock;
  };

  const getSessionColor = (type: string) => {
    if (type.includes("Sprint")) {
      return {
        text: "text-orange-500",
        background: "bg-orange-500/10",
        border: "border-orange-500/20",
      };
    }

    if (type === "Qualifying") {
      return {
        text: "text-purple-500",
        background: "bg-purple-500/10",
        border: "border-purple-500/20",
      };
    }

    if (type === "Race") {
      return {
        text: "text-f1-accent",
        background: "bg-f1-accent/10",
        border: "border-f1-accent/20",
      };
    }

    return {
      text: "text-f1-muted",
      background: "bg-f1-surface",
      border: "border-f1-border",
    };
  };

  const getStatusDetails = (status: string) => {
    switch (status) {
      case "completed":
        return {
          label: "Completed",
          icon: CheckCircle2,
          style: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
        };

      case "live":
        return {
          label: "Live",
          icon: null,
          style: "bg-f1-accent/10 text-f1-accent border-f1-accent/20",
        };

      default:
        return {
          label: "Upcoming",
          icon: Circle,
          style: "bg-f1-surface text-f1-muted border-f1-border",
        };
    }
  };

  if (sessions.length === 0) {
    return (
      <div className="border border-f1-border rounded-xl p-8 text-center bg-f1-card">
        <Clock size={24} className="mx-auto mb-3 text-f1-muted opacity-40" />
        <p className="text-sm text-f1-muted">No session schedule available.</p>
      </div>
    );
  }

  return (
    <div className="relative">
      <div className="space-y-3 sm:space-y-4">
        {sessions.map((session, index) => {
          const SessionIcon = getSessionIcon(session.type);
          const colors = getSessionColor(session.type);
          const status = getStatusDetails(session.status);
          const StatusIcon = status.icon;

          return (
            <motion.div
              key={session.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.35,
                delay: index * 0.06,
              }}
              className="relative flex gap-3 sm:gap-4"
            >
              {/* TIMELINE INDICATOR */}
              <div className="relative flex flex-col items-center w-8 shrink-0">
                <div
                  className={`relative z-10 w-8 h-8 flex items-center justify-center rounded-full border ${colors.background} ${colors.border}`}
                >
                  <SessionIcon size={14} className={colors.text} />
                </div>

                {index !== sessions.length - 1 && (
                  <div className="absolute top-8 bottom-[-16px] w-px bg-f1-border" />
                )}
              </div>

              {/* SESSION CARD */}
              <div className="flex-1 min-w-0 border border-f1-border rounded-xl bg-f1-card overflow-hidden transition-colors hover:border-f1-muted/40">
                <div className="p-3 sm:p-4">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    {/* SESSION INFORMATION */}
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span
                          className={`font-display text-sm sm:text-base font-bold uppercase tracking-wide ${colors.text}`}
                        >
                          {session.type}
                        </span>

                        {session.status === "live" && (
                          <span className="flex items-center gap-1.5 text-[9px] font-mono uppercase tracking-widest text-f1-accent">
                            <span className="w-1.5 h-1.5 rounded-full bg-f1-accent animate-pulse" />
                            On Track
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[10px] sm:text-xs text-f1-muted">
                        <span className="flex items-center gap-1.5">
                          <Clock size={12} />
                          {session.day} · {session.time}
                        </span>

                        <span className="flex items-center gap-1.5">
                          <Timer size={12} />
                          {session.duration}
                        </span>
                      </div>
                    </div>

                    {/* SESSION STATUS */}
                    <div
                      className={`inline-flex w-fit items-center gap-1.5 px-2.5 py-1.5 border rounded-md font-mono text-[9px] uppercase tracking-wider shrink-0 ${status.style}`}
                    >
                      {StatusIcon ? (
                        <StatusIcon size={11} />
                      ) : (
                        <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
                      )}

                      {status.label}
                    </div>
                  </div>
                </div>

                {/* LIVE SESSION ACCENT */}
                {session.status === "live" && (
                  <div className="h-0.5 w-full bg-f1-accent/70" />
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

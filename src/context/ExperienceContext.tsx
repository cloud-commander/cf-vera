import React, { createContext, useContext, useState, useCallback } from "react";
import {
  EXPERIENCE_DATA,
  type ExperienceMoment,
  type Persona,
} from "@/data/experience-data";
import { useSession } from "./SessionContext";

interface ExperienceContextType {
  activeMoment: ExperienceMoment | null;
  completedMoments: Set<string>;
  triggerMoment: (momentId: string) => void;
  dismissMoment: () => void;
  resetProgress: () => void;
  persona: Persona;
  setPersona: (persona: Persona) => void;
}

export const ExperienceContext = createContext<
  ExperienceContextType | undefined
>(undefined);

export function ExperienceProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isAuthenticated } = useSession();
  const [activeMoment, setActiveMoment] = useState<ExperienceMoment | null>(
    null,
  );
  const [completedMoments, setCompletedMoments] = useState<Set<string>>(() => {
    const saved = localStorage.getItem("vfg_experience_progress");
    return saved ? new Set(JSON.parse(saved)) : new Set();
  });

  // Derive persona from session role
  const persona: Persona =
    isAuthenticated && user
      ? user.access_role === "admin"
        ? "architect"
        : user.access_role === "contractor"
          ? "contractor"
          : "staff"
      : "public";

  // Manual override if needed
  const [manualPersona, setManualPersona] = useState<Persona | null>(null);
  const activePersona = manualPersona || persona;

  // Global Cooldown to prevent "spamming" the user
  const [lastDismissed, setLastDismissed] = useState<number>(() => {
    return parseInt(localStorage.getItem("vfg_last_dismissed") || "0", 10);
  });

  const MOMENT_COOLDOWN_MS = 45000; // 45 seconds cooldown between moments

  const triggerMoment = useCallback(
    (momentId: string) => {
      setActiveMoment((prev) => {
        // 1. If a moment is already active, don't interrupt it
        if (prev) return prev;

        // 2. Check if already completed
        if (completedMoments.has(momentId)) return prev;

        // 3. Check global cooldown (unless it's the very first welcome moment?)
        // We allow the first moment to bypass cooldown if lastDismissed is 0 (fresh session)
        const now = Date.now();
        if (lastDismissed > 0 && now - lastDismissed < MOMENT_COOLDOWN_MS) {
          // console.log(`Moment ${momentId} suppressed by cooldown.`);
          return prev;
        }

        const moment = EXPERIENCE_DATA.find((m) => m.id === momentId);
        if (!moment) return prev;

        // 4. Persona check
        if (moment.persona && !moment.persona.includes(persona)) {
          return prev;
        }

        // 5. Handle Delay
        if (moment.delay) {
          setTimeout(() => {
            setActiveMoment((current) => {
              // Re-check active state before showing delayed moment
              if (current) return current;
              return moment;
            });
          }, moment.delay);
          return prev; // Waiting for timeout
        }

        return moment;
      });
    },
    [completedMoments, persona, lastDismissed],
  );

  const dismissMoment = useCallback(() => {
    if (activeMoment) {
      setCompletedMoments((prev) => {
        const next = new Set(prev).add(activeMoment.id);
        localStorage.setItem(
          "vfg_experience_progress",
          JSON.stringify(Array.from(next)),
        );
        return next;
      });
      setActiveMoment(null);

      // Set cooldown timestamp
      const now = Date.now();
      setLastDismissed(now);
      localStorage.setItem("vfg_last_dismissed", now.toString());
    }
  }, [activeMoment]);

  const resetProgress = useCallback(() => {
    setCompletedMoments(new Set());
    localStorage.removeItem("vfg_experience_progress");
  }, []);

  return (
    <ExperienceContext.Provider
      value={{
        activeMoment,
        completedMoments,
        triggerMoment,
        dismissMoment,
        resetProgress,
        persona: activePersona,
        setPersona: setManualPersona,
      }}
    >
      {children}
    </ExperienceContext.Provider>
  );
}

export function useExperience() {
  const context = useContext(ExperienceContext);
  if (!context)
    throw new Error("useExperience must be used within ExperienceProvider");
  return context;
}

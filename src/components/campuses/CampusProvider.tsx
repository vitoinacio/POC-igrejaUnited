"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  defaultCampusId,
  findCampus,
} from "@/services/campuses/campus.service";
import { CampusContext } from "./campus-context";
export function CampusProvider({
  initialCampusId,
  invalidCampus = false,
  children,
}: {
  initialCampusId: string;
  invalidCampus?: boolean;
  children: React.ReactNode;
}) {
  const [campusId, setCampusId] = useState(initialCampusId);
  const [notice, setNotice] = useState(
    invalidCampus
      ? "A unidade indicada não está disponível. Escolhemos uma unidade válida para você."
      : "",
  );
  const campus = findCampus(campusId) ?? findCampus(defaultCampusId)!;
  const persist = useCallback((id: string) => {
    try {
      sessionStorage.setItem("united-campus", id);
    } catch {
      /* Cookie still supports navigation when session storage is unavailable. */
    }
    document.cookie =
      "united-campus=" +
      encodeURIComponent(id) +
      "; path=/; max-age=2592000; SameSite=Lax" +
      (location.protocol === "https:" ? "; Secure" : "");
  }, []);
  const selectCampus = useCallback(
    (id: string) => {
      const next = findCampus(id);
      if (!next) return;
      setCampusId(next.id);
      setNotice("");
      persist(next.id);
      const url = new URL(location.href);
      url.searchParams.set("campus", next.slug);
      url.searchParams.delete("tipo");
      url.searchParams.delete("perfil");
      history.replaceState(history.state, "", url);
    },
    [persist],
  );
  useEffect(() => {
    persist(campus.id);
    const pop = () => {
      const next = findCampus(
        new URLSearchParams(location.search).get("campus"),
      );
      if (next) {
        setCampusId(next.id);
        persist(next.id);
      }
    };
    window.addEventListener("popstate", pop);
    return () => window.removeEventListener("popstate", pop);
  }, [campus.id, persist]);
  const value = useMemo(
    () => ({ campus, selectCampus, notice }),
    [campus, selectCampus, notice],
  );
  return (
    <CampusContext.Provider value={value}>{children}</CampusContext.Provider>
  );
}

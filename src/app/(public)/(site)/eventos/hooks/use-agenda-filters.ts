"use client";

import { useEffect, useState } from "react";
import { useCampus } from "@/shared/campuses";
import { getCampusEvents } from "@/shared/campuses/model";

const filters = [
  { id: "todos", label: "Todos" },
  { id: "weekly", label: "Semanais" },
  { id: "special_service", label: "Cultos especiais" },
  { id: "event", label: "Eventos" },
  { id: "series", label: "Séries" },
] as const;
type AgendaFilter = (typeof filters)[number]["id"];
const parseFilter = (value: string | null | undefined): AgendaFilter =>
  filters.find((filter) => filter.id === value)?.id ?? "todos";

export function useAgendaFilters(initialType?: string) {
  const { campus } = useCampus();
  const [selection, setSelection] = useState({
    campusId: campus.id,
    type: parseFilter(initialType),
  });
  // Forget the previous campus filter, including when returning to that campus later.
  if (selection.campusId !== campus.id) {
    setSelection({ campusId: campus.id, type: "todos" });
  }
  const type = selection.campusId === campus.id ? selection.type : "todos";

  useEffect(() => {
    const onPopState = () =>
      setSelection({
        campusId: campus.id,
        type: parseFilter(new URLSearchParams(location.search).get("tipo")),
      });
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [campus.id]);

  const select = (type: AgendaFilter) => {
    setSelection({ campusId: campus.id, type });
    const url = new URL(location.href);
    if (type === "todos") url.searchParams.delete("tipo");
    else url.searchParams.set("tipo", type);
    history.replaceState(history.state, "", url);
  };
  const events = getCampusEvents(campus).filter(
    (event) =>
      type === "todos" ||
      (type === "event" && event.type === "event") ||
      (type === "special_service" && event.type === "special_service"),
  );

  return { campus, type, filters, events, select };
}

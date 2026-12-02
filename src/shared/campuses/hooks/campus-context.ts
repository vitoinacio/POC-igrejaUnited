"use client";
import { createContext, useContext } from "react";
import type { Campus } from "@/shared/campuses/model";
interface CampusContextValue {
  campus: Campus;
  selectCampus: (id: string) => void;
  notice: string;
}
export const CampusContext = createContext<CampusContextValue | null>(null);
export function useCampus() {
  const context = useContext(CampusContext);
  if (!context) throw new Error("CampusProvider ausente");
  return context;
}

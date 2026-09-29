"use client";

import { useMemo, useState } from "react";
import { ugroups, ugroupCategories } from "../ugroups.data";
import type { UGroupCategory } from "../ugroups.types";

export function useUGroupsViewModel() {
  const [type, setType] = useState<UGroupCategory | "Todos">("Todos");
  const filtered = useMemo(
    () => type === "Todos" ? ugroups : ugroups.filter(group => group.type === type),
    [type, ugroups],
  );
  return { type, setType, filtered, ugroupCategories };
}

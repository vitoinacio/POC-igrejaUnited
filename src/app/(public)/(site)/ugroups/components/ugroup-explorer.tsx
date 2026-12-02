"use client";
import { ugroupsStyles } from "../styles/ugroups.styles";
import { cn } from "@/lib/utils";
import { SectionTransition } from "@/components/editorial/SectionTransition";
import { CampusSelector, useCampus } from "@/shared/campuses";

import { GroupResults } from "./GroupResults";
export function UGroupExplorer() {
  const { campus } = useCampus();
  return (
    <>
      <div
        className={cn(
          "ed-band ugroups-campus ed-teal",
          ugroupsStyles.ugroupsCampus,
        )}
      >
        <SectionTransition />
        <CampusSelector
          id="selecionar-campus"
          dark
          label="Escolha a sua unidade (campus)"
        />
      </div>
      <GroupResults key={campus.id} />
    </>
  );
}

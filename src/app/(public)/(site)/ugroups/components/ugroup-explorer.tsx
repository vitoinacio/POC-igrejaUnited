"use client";
import { SectionTransition } from "@/components/editorial/SectionTransition";
import { CampusSelector } from "@/components/campuses/CampusSelector";
import { useCampus } from "@/components/campuses/campus-context";
import { GroupResults } from "./GroupResults";
export function UGroupExplorer() {
  const { campus } = useCampus();
  return (
    <>
      <div className="ed-band ugroups-campus ed-teal">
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

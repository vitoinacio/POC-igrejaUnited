"use client";
import { MapPin, Check } from "lucide-react";
import { campuses } from "@/services/campuses/campus.data";
import { useCampus } from "./campus-context";
import { CampusPicker } from "./CampusPicker";
export function CampusSelector({
  label = "Escolha um campus",
  dark = false,
  id,
}: {
  label?: string;
  dark?: boolean;
  id?: string;
}) {
  const { campus, selectCampus, notice } = useCampus();
  const featured = campuses.filter((c) =>
    ["andarai", "campo-grande", "caxias", "zona-sul"].includes(c.id),
  );
  const choices = featured.some((c) => c.id === campus.id)
    ? featured
    : [...featured, campus];
  return (
    <div id={id} className={"campus-selector" + (dark ? " is-inverse" : "")}>
      <p className="px-eyebrow">{label}</p>
      <div className="campus-options" role="group" aria-label={label}>
        {choices.map((item) => (
          <button
            key={item.id}
            type="button"
            className="campus-chip"
            aria-pressed={campus.id === item.id}
            onClick={() => selectCampus(item.id)}
          >
            <MapPin size={15} aria-hidden="true" />
            {item.shortName}
            {campus.id === item.id && <Check size={13} aria-hidden="true" />}
          </button>
        ))}
        <CampusPicker />
      </div>
      {notice && (
        <p className="campus-notice" role="status">
          {notice}
        </p>
      )}
    </div>
  );
}

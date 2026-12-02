"use client";
import { campusesStyles } from "@/shared/campuses/styles";
import { cn } from "@/lib/utils";
import { MapPin, Check } from "lucide-react";
import { campuses } from "@/shared/campuses/model";
import { useCampus } from "../hooks/campus-context";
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
    <div
      id={id}
      className={cn(
        "campus-selector" + (dark ? " is-inverse" : ""),
        campusesStyles.campusSelector,
      )}
    >
      <p className="px-eyebrow">{label}</p>
      <div
        className={cn("campus-options", campusesStyles.campusOptions)}
        role="group"
        aria-label={label}
      >
        {choices.map((item) => (
          <button
            key={item.id}
            type="button"
            className={cn("campus-chip", campusesStyles.campusChip)}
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
        <p
          className={cn("campus-notice", campusesStyles.campusNotice)}
          role="status"
        >
          {notice}
        </p>
      )}
    </div>
  );
}

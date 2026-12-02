"use client";
import { campusesStyles } from "@/shared/campuses/styles";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useCampus } from "../hooks/campus-context";
import { CampusDetails } from "./CampusDetails";
import { campusPhotoTreatment } from "../model/campus-photo";
export function CampusFeature({ agenda = false }: { agenda?: boolean }) {
  const { campus } = useCampus();
  const photo = campusPhotoTreatment(campus.photo, campus.focalPoint);
  return (
    <CampusDetails
      campus={campus}
      className={cn(
        "campus-feature" + (agenda && photo.portrait ? " has-portrait" : ""),
        campusesStyles.campusFeature,
      )}
    >
      <Image
        unoptimized
        src={campus.photo}
        alt={campus.photoAlt}
        fill
        sizes="(max-width:740px) 90vw, 30vw"
        style={{ objectPosition: campus.focalPoint }}
      />
      <span
        className={cn(
          "campus-feature-shade",
          campusesStyles.campusFeatureShade,
        )}
      />
      <span
        className={cn("campus-feature-copy", campusesStyles.campusFeatureCopy)}
      >
        <small>{agenda ? "AGENDA DO CAMPUS" : "UNIDADE EM DESTAQUE"}</small>
        <span
          className={cn(
            "campus-feature-title",
            campusesStyles.campusFeatureTitle,
          )}
        >
          {campus.name}
        </span>
        <span>{campus.city ?? campus.region}</span>
        {agenda && (
          <span
            className={cn(
              "campus-feature-description",
              campusesStyles.campusFeatureDescription,
            )}
          >
            Você está vendo a programação desta unidade.
          </span>
        )}
      </span>
      <span className="px-round" aria-hidden="true">
        →
      </span>
    </CampusDetails>
  );
}

"use client";
import Image from "next/image";
import { useCampus } from "./campus-context";
import { CampusDetails } from "./CampusDetails";
import { campusPhotoTreatment } from "./campus-photo";
export function CampusFeature({ agenda = false }: { agenda?: boolean }) {
  const { campus } = useCampus();
  const photo = campusPhotoTreatment(campus.photo, campus.focalPoint);
  return (
    <CampusDetails
      campus={campus}
      className={
        "campus-feature" + (agenda && photo.portrait ? " has-portrait" : "")
      }
    >
      <Image
        unoptimized
        src={campus.photo}
        alt={campus.photoAlt}
        fill
        sizes="(max-width:740px) 90vw, 30vw"
        style={{ objectPosition: campus.focalPoint }}
      />
      <span className="campus-feature-shade" />
      <span className="campus-feature-copy">
        <small>{agenda ? "AGENDA DO CAMPUS" : "UNIDADE EM DESTAQUE"}</small>
        <span className="campus-feature-title">{campus.name}</span>
        <span>{campus.city ?? campus.region}</span>
        {agenda && (
          <span className="campus-feature-description">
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

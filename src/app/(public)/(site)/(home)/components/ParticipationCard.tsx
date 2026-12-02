"use client";
import { homeStyles } from "../styles/home.styles";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { useCampus } from "@/shared/campuses";
import { campusHref } from "@/shared/campuses/model";
import { participationSteps } from "../home.data";
export function ParticipationCard({
  step,
  index,
}: {
  step: (typeof participationSteps)[number];
  index: number;
}) {
  const { campus } = useCampus();
  return (
    <Link
      href={campusHref(step.href, campus)}
      className={cn("px-card px-card-" + index, homeStyles.pxCard)}
    >
      <div className={cn("px-card-photo", homeStyles.pxCardPhoto)}>
        <Image
          unoptimized
          className={cn("px-depth", homeStyles.pxDepth)}
          src={step.image}
          alt={step.imageAlt}
          fill
          sizes="(max-width:740px) 170px, 18vw"
        />
      </div>
      <div className={cn("px-card-overlay", homeStyles.pxCardOverlay)} />
      <div className={cn("px-card-copy", homeStyles.pxCardCopy)}>
        <h3>{step.title}</h3>
        <p>{step.description}</p>
      </div>
      <span className="px-round" aria-hidden="true">
        →
      </span>
    </Link>
  );
}

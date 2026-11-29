"use client";
import Image from "next/image";
import Link from "next/link";
import { useCampus } from "@/components/campuses/campus-context";
import { campusHref } from "@/services/campuses/campus.service";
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
      className={"px-card px-card-" + index}
    >
      <div className="px-card-photo">
        <Image
          unoptimized
          className="px-depth"
          src={step.image}
          alt={step.imageAlt}
          fill
          sizes="(max-width:740px) 170px, 18vw"
        />
      </div>
      <div className="px-card-overlay" />
      <div className="px-card-copy">
        <h3>{step.title}</h3>
        <p>{step.description}</p>
      </div>
      <span className="px-round" aria-hidden="true">
        →
      </span>
    </Link>
  );
}

import type { CSSProperties } from "react";
type PhotoTreatment = {
  desktop: string;
  tablet: string;
  mobile: string;
  ratio: string;
  scale: number;
};
const treatments: Record<string, PhotoTreatment> = {
  "/images/editorial-official/prayer-school.webp": {
    desktop: "51% 10%",
    tablet: "51% 8%",
    mobile: "51% 5%",
    ratio: "1080 / 795",
    scale: 1.02,
  },
  "/images/editorial-official/worship.webp": {
    desktop: "64% 32%",
    tablet: "64% 35%",
    mobile: "64% 40%",
    ratio: "1600 / 1066",
    scale: 1.025,
  },
  "/images/editorial-official/recreio.webp": {
    desktop: "50% 25%",
    tablet: "50% 30%",
    mobile: "50% 35%",
    ratio: "932 / 391",
    scale: 1.025,
  },
  "/images/united-editorial/school.webp": {
    desktop: "85% 100%",
    tablet: "75% 100%",
    mobile: "65% 100%",
    ratio: "464 / 366",
    scale: 1.02,
  },
};
export function photoStyle(
  src: string,
  fallback = "center 40%",
): CSSProperties {
  const treatment = treatments[src];
  return {
    "--photo-focal": treatment?.desktop ?? fallback,
    "--photo-focal-tablet": treatment?.tablet ?? fallback,
    "--photo-focal-mobile": treatment?.mobile ?? fallback,
    "--photo-ratio": treatment?.ratio ?? "16 / 9",
    "--photo-scale": treatment?.scale ?? 1.025,
  } as CSSProperties;
}

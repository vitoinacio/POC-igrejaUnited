import type { CSSProperties } from "react";
const photos: Record<
  string,
  {
    portrait: boolean;
    desktop: string;
    tablet: string;
    mobile: string;
    ratio: string;
  }
> = {
  "/images/editorial-official/pinheiros.webp": {
    portrait: true,
    desktop: "49% 42%",
    tablet: "49% 42%",
    mobile: "49% 42%",
    ratio: "410 / 561",
  },
  "/images/editorial-official/portugal.webp": {
    portrait: true,
    desktop: "48% 43%",
    tablet: "48% 43%",
    mobile: "48% 43%",
    ratio: "410 / 561",
  },
  "/images/editorial-official/sao-joao-de-meriti.webp": {
    portrait: true,
    desktop: "50% 36%",
    tablet: "50% 36%",
    mobile: "50% 36%",
    ratio: "410 / 562",
  },
  "/images/editorial-official/recreio.webp": {
    portrait: false,
    desktop: "50% 49%",
    tablet: "50% 49%",
    mobile: "50% 49%",
    ratio: "932 / 391",
  },
  "/images/editorial-official/vila-da-penha.webp": {
    portrait: true,
    desktop: "62% 41%",
    tablet: "62% 41%",
    mobile: "62% 41%",
    ratio: "410 / 561",
  },
  "/images/editorial-official/caxias.webp": {
    portrait: true,
    desktop: "57% 45%",
    tablet: "57% 45%",
    mobile: "57% 45%",
    ratio: "410 / 560",
  },
  "/images/editorial-official/zona-sul.webp": {
    portrait: true,
    desktop: "50% 35%",
    tablet: "50% 35%",
    mobile: "50% 35%",
    ratio: "410 / 560",
  },
  "/images/editorial-official/sao-goncalo.webp": {
    portrait: true,
    desktop: "50% 43%",
    tablet: "50% 43%",
    mobile: "50% 43%",
    ratio: "410 / 561",
  },
  "/images/editorial-official/campos.webp": {
    portrait: true,
    desktop: "60% 44%",
    tablet: "60% 44%",
    mobile: "60% 44%",
    ratio: "410 / 561",
  },
  "/images/editorial-official/curicica.webp": {
    portrait: true,
    desktop: "56% 44%",
    tablet: "56% 44%",
    mobile: "56% 44%",
    ratio: "410 / 560",
  },
  "/images/editorial-official/andarai.webp": {
    portrait: true,
    desktop: "27% 39%",
    tablet: "27% 39%",
    mobile: "27% 39%",
    ratio: "410 / 562",
  },
  "/images/editorial-official/campo-grande.webp": {
    portrait: false,
    desktop: "54% 45%",
    tablet: "54% 45%",
    mobile: "54% 45%",
    ratio: "930 / 391",
  },
  "/images/editorial-official/pechincha.webp": {
    portrait: false,
    desktop: "52% 47%",
    tablet: "52% 47%",
    mobile: "52% 47%",
    ratio: "930 / 389",
  },
  "/images/editorial-official/bela-vista.webp": {
    portrait: true,
    desktop: "57% 42%",
    tablet: "57% 42%",
    mobile: "57% 42%",
    ratio: "410 / 560",
  },
};
export function campusPhotoTreatment(src: string, focalPoint: string) {
  const photo = photos[src];
  return {
    portrait: photo?.portrait ?? true,
    style: {
      "--unit-photo-focal": photo?.desktop ?? focalPoint,
      "--unit-photo-focal-tablet": photo?.tablet ?? focalPoint,
      "--unit-photo-focal-mobile": photo?.mobile ?? focalPoint,
      "--unit-photo-ratio": photo?.ratio ?? "4 / 5",
    } as CSSProperties,
  };
}

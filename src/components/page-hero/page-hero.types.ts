import type { ReactNode } from "react";
export interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  mobileTitle?: ReactNode;
  description: string;
  mobileDescription?: string;
  image: string;
  mobileImage?: string;
  imageAlt?: string;
  focalPoint?: string;
  words?: readonly string[];
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
  className?: string;
}

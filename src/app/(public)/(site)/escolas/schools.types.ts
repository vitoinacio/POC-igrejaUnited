import type { SchoolId } from "@/services/campuses/campus.types";
export interface School {
  id: SchoolId;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}
export interface FaqItem {
  question: string;
  answer: string;
}

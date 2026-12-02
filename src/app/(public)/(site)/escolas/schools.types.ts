import type { SchoolId } from "@/shared/campuses/model";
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

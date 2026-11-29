export type PublicationStatus = "confirmed" | "source-supplied" | "pending";
export interface DataSource {
  status: PublicationStatus;
  reference: string;
  note?: string;
}
export interface Campus {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  city?: string;
  region: string;
  country?: "BR" | "PT";
  timezone: string;
  address?: string;
  addressPending?: boolean;
  instagram?: string;
  photo: string;
  photoAlt: string;
  focalPoint: string;
  source: DataSource;
  active: boolean;
}
export type GatheringType =
  "weekly" | "service" | "special_service" | "meeting";
export interface WeeklyGathering {
  id: string;
  campusId: string;
  weekday: number;
  times: readonly string[];
  title: string;
  type: GatheringType;
  description?: string;
  source: DataSource;
}
export interface CampusEvent {
  id: string;
  campusId: string;
  title: string;
  description: string;
  type: GatheringType | "event";
  start?: string;
  end?: string;
  source: DataSource;
}
export interface CampusSeries {
  id: string;
  campusId: string;
  title: string;
  summary: string;
  artwork: string;
  artworkAlt: string;
  status: "current" | "upcoming" | "archive";
  start?: string;
  end?: string;
  link?: string;
  source: DataSource;
}
export type GroupCategory =
  "Casais" | "Jovens" | "Homens" | "Mulheres" | "Mulheres 30+" | "Mistos";
export interface CampusGroup {
  id: string;
  campusId?: string;
  candidateCampusId?: string;
  name: string;
  category: GroupCategory;
  neighborhood?: string;
  weekday?: number;
  time?: string;
  description?: string;
  participationLink?: string;
  photo?: string;
  source: DataSource;
}
export type SchoolId =
  "primeiros-passos" | "escola-united" | "escola-ministerio";
export interface SchoolOffering {
  id: string;
  campusId: string;
  schoolId: SchoolId;
  description: string;
  enrollmentLink?: string;
  source: DataSource;
}

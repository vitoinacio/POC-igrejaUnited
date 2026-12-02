import {
  campuses,
  campusEvents,
  campusGroups,
  campusSeries,
  schoolOfferings,
  weeklyGatherings,
} from "./campus.data";
import type {
  Campus,
  CampusEvent,
  CampusGroup,
  CampusSeries,
  SchoolOffering,
  WeeklyGathering,
} from "./campus.types";
export const defaultCampusId = "andarai";
export const weekdayNames = [
  "Domingo",
  "Segunda-feira",
  "Terça-feira",
  "Quarta-feira",
  "Quinta-feira",
  "Sexta-feira",
  "Sábado",
] as const;
export const weekdayShort = [
  "DOM",
  "SEG",
  "TER",
  "QUA",
  "QUI",
  "SEX",
  "SÁB",
] as const;
export const normalizeSearch = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("pt-BR")
    .trim();
export function findCampus(
  value: string | null | undefined,
): Campus | undefined {
  return campuses.find((c) => c.active && (c.id === value || c.slug === value));
}
export function campusHref(
  path: string,
  campus: Pick<Campus, "slug">,
  extra?: Record<string, string>,
) {
  const [pathname, hash] = path.split("#");
  const [base, query] = pathname.split("?");
  const params = new URLSearchParams(query);
  params.set("campus", campus.slug);
  Object.entries(extra ?? {}).forEach(([key, value]) => params.set(key, value));
  return base + "?" + params.toString() + (hash ? "#" + hash : "");
}
export function getWeeklyGatherings(
  campusId: string,
  records: readonly WeeklyGathering[] = weeklyGatherings,
) {
  return records
    .filter(
      (item) => item.campusId === campusId && item.source.status !== "pending",
    )
    .toSorted(
      (a, b) =>
        (a.weekday === 0 ? -1 : a.weekday) - (b.weekday === 0 ? -1 : b.weekday),
    );
}
export function getCampusGroups(
  campusId: string,
  category = "Todos",
  records: readonly CampusGroup[] = campusGroups,
) {
  return records.filter(
    (item) =>
      item.campusId === campusId &&
      item.source.status !== "pending" &&
      (category === "Todos" || item.category === category),
  );
}
export function getCampusSeries(
  campusId: string,
  records: readonly CampusSeries[] = campusSeries,
) {
  return records.filter(
    (item) =>
      item.campusId === campusId &&
      item.source.status !== "pending" &&
      item.status !== "archive",
  );
}
export function getCampusEvents(
  campus: Campus,
  records: readonly CampusEvent[] = campusEvents,
  now = Date.now(),
) {
  return records
    .filter(
      (item): item is CampusEvent & { start: string } =>
        item.campusId === campus.id &&
        item.source.status !== "pending" &&
        typeof item.start === "string" &&
        Number.isFinite(Date.parse(item.start)) &&
        Date.parse(item.end ?? item.start) >= now,
    )
    .toSorted((a, b) => Date.parse(a.start) - Date.parse(b.start));
}
export function getSchoolOfferings(
  campusId: string,
  records: readonly SchoolOffering[] = schoolOfferings,
) {
  return records.filter(
    (item) => item.campusId === campusId && item.source.status !== "pending",
  );
}
export function publicAddress(campus: Campus) {
  return campus.addressPending ? undefined : campus.address;
}
export function campusContact(campus: Campus) {
  return campus.instagram
    ? "https://www.instagram.com/" + campus.instagram + "/"
    : undefined;
}
export function formatCampusDate(iso: string, campus: Campus) {
  return new Intl.DateTimeFormat("pt-BR", {
    timeZone: campus.timezone,
    day: "2-digit",
    month: "2-digit",
    weekday: "short",
  }).format(new Date(iso));
}

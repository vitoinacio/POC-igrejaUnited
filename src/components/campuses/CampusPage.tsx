import { cookies } from "next/headers";
import {
  defaultCampusId,
  findCampus,
} from "@/services/campuses/campus.service";
import { CampusProvider } from "./CampusProvider";
export type CampusSearchParams = Promise<
  Record<string, string | string[] | undefined>
>;
export async function CampusPage({
  searchParams,
  children,
}: {
  searchParams: CampusSearchParams;
  children: React.ReactNode;
}) {
  const params = await searchParams;
  const slug = typeof params.campus === "string" ? params.campus : undefined;
  const cookie = (await cookies()).get("united-campus")?.value;
  const campus =
    findCampus(slug) ?? findCampus(cookie) ?? findCampus(defaultCampusId)!;
  return (
    <CampusProvider
      key={campus.id}
      initialCampusId={campus.id}
      invalidCampus={Boolean(slug && !findCampus(slug))}
    >
      {children}
    </CampusProvider>
  );
}

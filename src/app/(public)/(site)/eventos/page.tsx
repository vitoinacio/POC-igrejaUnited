import type { Metadata } from "next";
import {
  CampusPage,
  type CampusSearchParams,
} from "@/components/campuses/CampusPage";
import { EventosView } from "./view/eventos-view";
export const metadata: Metadata = {
  title: "Agenda",
  description: "Programação, encontros e séries da Igreja United por campus.",
};
export default async function Page({
  searchParams,
}: {
  searchParams: CampusSearchParams;
}) {
  const params = await searchParams;
  return (
    <CampusPage searchParams={Promise.resolve(params)}>
      <EventosView
        initialType={typeof params.tipo === "string" ? params.tipo : undefined}
      />
    </CampusPage>
  );
}

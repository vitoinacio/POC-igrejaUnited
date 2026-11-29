import type { Metadata } from "next";
import {
  CampusPage,
  type CampusSearchParams,
} from "@/components/campuses/CampusPage";
import { VoluntariadoView } from "./view/voluntariado-view";
export const metadata: Metadata = {
  title: "Voluntariado",
  description:
    "Conheça as áreas de serviço da Igreja United e converse com a liderança da sua unidade para participar.",
};
export default function Page({
  searchParams,
}: {
  searchParams: CampusSearchParams;
}) {
  return (
    <CampusPage searchParams={searchParams}>
      <VoluntariadoView />
    </CampusPage>
  );
}

import type { Metadata } from "next";
import {
  CampusPage,
  type CampusSearchParams,
} from "@/components/campuses/CampusPage";
import { UGroupsView } from "./view/ugroups-view";
export const metadata: Metadata = {
  title: "UGroups",
  description:
    "Escolha seu campus e conheça os UGroups publicados para sua unidade: vida em comunidade, relacionamentos e crescimento na fé.",
};
export default function Page({
  searchParams,
}: {
  searchParams: CampusSearchParams;
}) {
  return (
    <CampusPage searchParams={searchParams}>
      <UGroupsView />
    </CampusPage>
  );
}

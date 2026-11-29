import type { Metadata } from "next";
import {
  CampusPage,
  type CampusSearchParams,
} from "@/components/campuses/CampusPage";
import { UnidadesView } from "./view/unidades-view";
export const metadata: Metadata = {
  title: "Unidades",
  description:
    "Encontre uma comunidade da Igreja United e consulte a programação, os contatos e os horários de cada unidade.",
};
export default function Page({
  searchParams,
}: {
  searchParams: CampusSearchParams;
}) {
  return (
    <CampusPage searchParams={searchParams}>
      <UnidadesView />
    </CampusPage>
  );
}

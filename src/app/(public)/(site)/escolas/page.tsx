import type { Metadata } from "next";
import {
  CampusPage,
  type CampusSearchParams,
} from "@/components/campuses/CampusPage";
import { EscolasView } from "./view/escolas-view";
export const metadata: Metadata = {
  title: "Escolas",
  description:
    "Conheça a jornada recomendada das Escolas United: Primeiros Passos, Escola United (EU) e Escola de Ministério (EDM).",
};
export default function Page({
  searchParams,
}: {
  searchParams: CampusSearchParams;
}) {
  return (
    <CampusPage searchParams={searchParams}>
      <EscolasView />
    </CampusPage>
  );
}

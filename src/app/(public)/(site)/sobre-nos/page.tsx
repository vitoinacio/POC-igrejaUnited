import type { Metadata } from "next";
import {
  CampusPage,
  type CampusSearchParams,
} from "@/components/campuses/CampusPage";
import { SobreView } from "./view/sobre-view";
export const metadata: Metadata = {
  title: "Sobre nós",
  description:
    "Conheça a Igreja United, o chamado dos apóstolos Josh e Hanna Adams e o propósito de pregar o evangelho, formar discípulos e espalhar igrejas.",
};
export default function Page({
  searchParams,
}: {
  searchParams: CampusSearchParams;
}) {
  return (
    <CampusPage searchParams={searchParams}>
      <SobreView />
    </CampusPage>
  );
}

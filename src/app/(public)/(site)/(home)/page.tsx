import {
  CampusPage,
  type CampusSearchParams,
} from "@/components/campuses/CampusPage";
import { HomeView } from "./view/home-view";

export default function Page({
  searchParams,
}: {
  searchParams: CampusSearchParams;
}) {
  return (
    <CampusPage searchParams={searchParams}>
      <HomeView />
    </CampusPage>
  );
}

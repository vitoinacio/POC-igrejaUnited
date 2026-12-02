import { CampusPage, type CampusSearchParams } from "@/shared/campuses/server";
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

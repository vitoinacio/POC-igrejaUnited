import type { Metadata } from "next";
import { UGroupsView } from "./view/ugroups-view";

export const metadata: Metadata = { title: "UGroups" };

export default function Page() {
  return <UGroupsView />;
}
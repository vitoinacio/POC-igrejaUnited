import type { Metadata } from "next";
import { VoluntariadoView } from "./view/voluntariado-view";

export const metadata: Metadata = { title: "Voluntariado" };

export default function Page() {
  return <VoluntariadoView />;
}
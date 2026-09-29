import type { Metadata } from "next";
import { EventosView } from "./view/eventos-view";

export const metadata: Metadata = { title: "Eventos" };

export default function Page() {
  return <EventosView />;
}
import type { Metadata } from "next";
import { SobreView } from "./view/sobre-view";

export const metadata: Metadata = { title: "Sobre nós" };

export default function Page() {
  return <SobreView />;
}
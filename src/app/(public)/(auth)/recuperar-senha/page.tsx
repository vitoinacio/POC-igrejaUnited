import type { Metadata } from "next";
import { RecoveryView } from "./view/RecoveryView";

export const metadata: Metadata = {
  title: "Recuperar senha | United Team",
  description: "Recuperação de acesso ao United Team.",
  robots: { index: false, follow: false },
};

export default function RecoveryPage() {
  return <RecoveryView />;
}

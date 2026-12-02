import { LoginView } from "./view/login-view";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "United Team | Igreja United",
  description: "Acesso ao United Team da Igreja United.",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return <LoginView />;
}

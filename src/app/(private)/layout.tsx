import { PrivateShell } from "./components/PrivateShell";

export default function PrivateLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <PrivateShell>{children}</PrivateShell>;
}

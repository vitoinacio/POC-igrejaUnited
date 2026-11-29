import Link from "next/link";
import { cn } from "@/lib/utils";

interface SiteBrandProps {
  className?: string;
  onNavigate?: () => void;
}

export function SiteBrand({ className, onNavigate }: SiteBrandProps) {
  return (
    <Link
      href="/"
      aria-label="Igreja United — início"
      onClick={onNavigate}
      className={cn("site-brand", className)}
    >
      <span aria-hidden="true" className="mark">
        untd.
      </span>
      <span aria-hidden="true" className="wordmark">
        Igreja
        <br />
        <strong className="font-bold tracking-[0.27em]">United</strong>
      </span>
    </Link>
  );
}

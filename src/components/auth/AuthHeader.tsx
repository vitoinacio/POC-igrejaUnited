import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export function AuthHeader() {
  return (
    <header className="relative z-20 flex h-16 shrink-0 items-center justify-between gap-4 px-6 sm:h-[92px] sm:px-[5.5%] min-[68.75rem]:h-[96px]">
      <Link
        href="/"
        aria-label="Igreja United — início"
        className="shrink-0 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-editorial-deep focus-visible:ring-offset-4 focus-visible:ring-offset-editorial-paper"
      >
        <Image
          src="/images/auth/united-reference-mark.webp"
          alt="Igreja United"
          width={189}
          height={64}
          priority
          className="h-[39px] w-auto sm:h-[54px]"
        />
      </Link>
      <Link
        href="/"
        className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-editorial-paper text-sm font-medium underline-offset-4 outline-none transition-colors duration-200 hover:underline focus-visible:ring-2 focus-visible:ring-editorial-deep focus-visible:ring-offset-4 focus-visible:ring-offset-editorial-paper"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        Voltar ao site
      </Link>
    </header>
  );
}

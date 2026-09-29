import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CommunitySection() {
  return (
    <section className="bg-secondary/45">
      <div className="page-shell grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:gap-20 lg:py-28">
        <div className="relative min-h-80 overflow-hidden rounded-3xl sm:min-h-105 lg:min-h-130">
          <Image
            src="/images/community-home.jpg"
            alt="Pessoas reunidas em comunidade"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="max-w-lg pb-2">
          <p className="eyebrow mb-4">Quem somos</p>
          <h2 className="font-serif text-4xl leading-tight tracking-[-0.02em] sm:text-5xl">
            Uma igreja para caminhar junto.
          </h2>
          <p className="mt-6 font-serif text-2xl leading-snug text-primary sm:text-3xl">
            Não fomos chamados para viver a fé sozinhos.
          </p>
          <p className="body-copy mt-5 max-w-md">
            Somos uma comunidade que deseja conhecer Jesus, viver Sua Palavra e caminhar juntos.
          </p>
          <Link
            href="/sobre-nos"
            className="group mt-8 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Conheça a United
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-focus-visible:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

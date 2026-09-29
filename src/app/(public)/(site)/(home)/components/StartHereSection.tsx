import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getStartLinks } from "../viewmodels/home.viewmodel";

export function StartHereSection() {
  const links = getStartLinks();

  return (
    <section className="page-shell pb-16 pt-24 sm:pb-20 sm:pt-28 lg:pb-28 lg:pt-32">
      <div className="mb-8 max-w-2xl sm:mb-10">
        <p className="eyebrow mb-3">Seu próximo passo</p>
        <h2 className="font-serif text-4xl leading-tight tracking-[-0.02em] sm:text-5xl">
          Por onde você quer começar?
        </h2>
        <p className="body-copy mt-4">Cada caminhada começa com um próximo passo.</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        <Link
          href="/unidades"
          className="group relative flex min-h-88 flex-col justify-end overflow-hidden rounded-3xl bg-primary p-7 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 sm:p-10"
        >
          <Image
            src="/images/church-building.jpg"
            alt="Fachada da United Andaraí"
            fill
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] group-focus-visible:scale-[1.03]"
          />
          <span className="image-overlay absolute inset-0" aria-hidden="true" />
          <span className="relative z-10 text-xs font-semibold uppercase tracking-[0.22em] text-white/80">
            Quero conhecer a United
          </span>
          <span className="relative z-10 mt-3 max-w-sm font-serif text-3xl leading-tight sm:text-4xl">
            Uma casa para caminhar junto.
          </span>
          <span className="relative z-10 mt-6 inline-flex items-center gap-2 text-sm font-medium">
            Encontrar uma unidade
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-focus-visible:translate-x-1" />
          </span>
        </Link>

        <div className="grid gap-3">
          {links.map(({ intent, title, description, href, Icon }) => (
            <Link
              key={href}
              href={href}
              className="group flex min-w-0 items-center gap-4 rounded-3xl border bg-white p-5 transition-colors duration-300 hover:bg-secondary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:p-6"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-secondary text-primary">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="eyebrow block text-[10px] tracking-[0.14em]">{intent}</span>
                <span className="mt-1 block font-serif text-xl leading-tight sm:text-2xl">{title}</span>
                <span className="mt-1 block text-sm text-muted-foreground">{description}</span>
              </span>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-primary transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-focus-visible:translate-x-1 group-focus-visible:-translate-y-1" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

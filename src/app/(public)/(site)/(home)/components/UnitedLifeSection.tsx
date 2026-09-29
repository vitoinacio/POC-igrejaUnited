import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { lifeMoments } from "../home.data";

const tileClasses = [
  "col-span-2 min-h-80 lg:col-span-6 lg:row-span-2 lg:min-h-0",
  "col-span-2 min-h-60 lg:col-span-6 lg:min-h-0",
  "col-span-1 min-h-52 lg:col-span-3 lg:min-h-0",
  "col-span-1 min-h-52 lg:col-span-3 lg:min-h-0",
] as const;

export function UnitedLifeSection() {
  return (
    <section className="page-shell py-16 sm:py-20 lg:py-28">
      <div className="mb-9 max-w-2xl">
        <p className="eyebrow mb-3">Vida na United</p>
        <h2 className="font-serif text-4xl leading-tight tracking-[-0.02em] sm:text-5xl">
          Mais do que encontros.<br />Uma vida compartilhada.
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-12 lg:grid-rows-[15rem_15rem]">
        {lifeMoments.map((moment, index) => (
          <Link
            key={moment.title}
            href={moment.href}
            className={`group relative flex flex-col justify-end overflow-hidden rounded-3xl bg-primary p-4 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 sm:p-6 ${tileClasses[index]}`}
          >
            <Image
              src={moment.image}
              alt=""
              fill
              sizes={index < 2 ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 1024px) 50vw, 25vw"}
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] group-focus-visible:scale-[1.03]"
            />
            <span className="absolute inset-0 bg-linear-to-t from-primary/90 via-primary/15 to-transparent" aria-hidden="true" />
            <span className="relative z-10 flex items-end justify-between gap-2">
              <span className="min-w-0">
                <span className="block font-serif text-xl leading-tight sm:text-3xl">{moment.title}</span>
                <span className="mt-1 block text-xs leading-snug text-white/85 sm:text-sm">{moment.description}</span>
              </span>
              <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-focus-visible:translate-x-1 group-focus-visible:-translate-y-1" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

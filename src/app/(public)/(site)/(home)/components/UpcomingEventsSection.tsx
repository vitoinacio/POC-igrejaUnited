import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { upcomingEvents } from "../home.data";

export function UpcomingEventsSection() {
  return (
    <section className="page-shell pb-20 sm:pb-24 lg:pb-32">
      <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow mb-3">Nossa agenda</p>
          <h2 className="font-serif text-4xl leading-tight tracking-[-0.02em] sm:text-5xl">
            Próximos na United.
          </h2>
        </div>
        <Link
          href="/eventos"
          className="group inline-flex min-h-11 items-center gap-2 self-start text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:self-auto"
        >
          Ver agenda
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-focus-visible:translate-x-1" aria-hidden="true" />
        </Link>
      </div>

      <div className="border-t">
        {upcomingEvents.map((event) => (
          <Link
            key={event.title}
            href="/eventos"
            className="group grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 border-b py-6 transition-colors duration-300 hover:bg-secondary/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary sm:grid-cols-[10rem_1fr_auto] sm:px-3 sm:py-8"
          >
            <span className="eyebrow col-span-2 tracking-[0.14em] sm:col-span-1">{event.when}</span>
            <span className="min-w-0">
              <span className="block font-serif text-2xl leading-tight sm:text-3xl">{event.title}</span>
              <span className="mt-1 block text-sm text-muted-foreground">{event.description}</span>
            </span>
            <ArrowUpRight className="h-5 w-5 shrink-0 text-primary transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-focus-visible:translate-x-1 group-focus-visible:-translate-y-1" aria-hidden="true" />
          </Link>
        ))}
      </div>
    </section>
  );
}

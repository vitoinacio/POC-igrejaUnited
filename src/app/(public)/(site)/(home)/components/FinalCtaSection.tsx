import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function FinalCtaSection() {
  return (
    <section className="page-shell py-16 sm:py-20 lg:py-28">
      <div className="rounded-3xl bg-primary px-7 py-12 text-white sm:px-12 sm:py-16 lg:px-20 lg:py-20">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-white/70">
          Existe um lugar para você
        </p>
        <h2 className="max-w-3xl font-serif text-4xl leading-tight tracking-[-0.02em] sm:text-5xl lg:text-6xl">
          Caminhe conosco.
        </h2>
        <p className="mt-5 max-w-xl text-sm leading-6 text-white/85 sm:text-base">
          Venha conhecer a United de perto.
        </p>
        <Button asChild size="lg" variant="outline" className="mt-8 border-white bg-white text-primary hover:bg-white/90">
          <Link href="/unidades">
            Encontrar uma unidade
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </section>
  );
}

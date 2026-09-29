"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { featuredLocations } from "../home.data";

export function LocationsSection() {
  const [activeLocation, setActiveLocation] = useState(0);

  return (
    <section className="bg-secondary/45">
      <div className="page-shell py-16 sm:py-20 lg:py-28">
        <div className="mb-9 max-w-2xl">
          <p className="eyebrow mb-3">Nossas unidades</p>
          <h2 className="font-serif text-4xl leading-tight tracking-[-0.02em] sm:text-5xl">
            Uma igreja.<br />Diferentes lugares.
          </h2>
          <p className="body-copy mt-4">Encontre uma comunidade perto de você.</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:items-stretch lg:gap-16">
          <div className="relative min-h-72 overflow-hidden rounded-3xl bg-primary sm:min-h-96 lg:min-h-120">
            {featuredLocations.map((location, index) => (
              <Image
                key={location.name}
                src={location.image}
                alt={index === activeLocation ? location.imageAlt : ""}
                aria-hidden={index !== activeLocation}
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className={`object-cover transition-opacity duration-500 ease-out ${index === activeLocation ? "opacity-100" : "opacity-0"}`}
              />
            ))}
            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-primary/80 to-transparent p-6 pt-16 text-white">
              <p className="font-serif text-2xl sm:text-3xl" aria-live="polite">
                {featuredLocations[activeLocation].name}
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <div className="border-t">
              {featuredLocations.map((location, index) => (
                <button
                  key={location.name}
                  type="button"
                  aria-pressed={activeLocation === index}
                  onClick={() => setActiveLocation(index)}
                  onMouseEnter={() => setActiveLocation(index)}
                  onFocus={() => setActiveLocation(index)}
                  className={`group flex w-full items-center justify-between gap-4 border-b px-2 py-5 text-left transition-colors duration-300 hover:bg-white/65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary sm:py-7 ${activeLocation === index ? "bg-white/75" : ""}`}
                >
                  <span className="min-w-0">
                    <span className="block font-serif text-2xl leading-tight sm:text-3xl">{location.name}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{location.region}</span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-primary transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" />
                </button>
              ))}
            </div>
            <Link
              href="/unidades"
              className="group mt-7 inline-flex min-h-11 items-center gap-2 self-start text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Encontrar uma United
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-focus-visible:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

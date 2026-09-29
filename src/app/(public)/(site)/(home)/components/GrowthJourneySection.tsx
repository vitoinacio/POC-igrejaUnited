"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { journeySteps } from "../home.data";

export function GrowthJourneySection() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="bg-secondary/35">
      <div className="page-shell py-16 sm:py-20 lg:py-28">
        <div className="mb-9 max-w-2xl">
          <p className="eyebrow mb-3">Caminho de crescimento</p>
          <h2 className="font-serif text-4xl leading-tight tracking-[-0.02em] sm:text-5xl">
            Crescer é uma jornada.
          </h2>
          <p className="body-copy mt-4">Queremos caminhar com você em cada etapa.</p>
        </div>

        <div className="grid items-stretch gap-8 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div className="relative min-h-72 overflow-hidden rounded-3xl bg-primary sm:min-h-96 lg:min-h-125">
            {journeySteps.map((step, index) => (
              <Image
                key={step.number}
                src={step.image}
                alt={index === activeStep ? step.imageAlt : ""}
                aria-hidden={index !== activeStep}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className={`object-cover transition-opacity duration-500 ease-out ${index === activeStep ? "opacity-100" : "opacity-0"}`}
              />
            ))}
          </div>

          <div className="flex flex-col justify-center">
            <div className="border-t">
              {journeySteps.map((step, index) => (
                <button
                  key={step.number}
                  type="button"
                  aria-pressed={activeStep === index}
                  onClick={() => setActiveStep(index)}
                  onMouseEnter={() => setActiveStep(index)}
                  onFocus={() => setActiveStep(index)}
                  className={`group flex w-full items-start gap-5 border-b px-2 py-5 text-left transition-colors duration-300 hover:bg-white/65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary sm:gap-7 sm:py-7 ${activeStep === index ? "bg-white/75" : ""}`}
                >
                  <span className="pt-1 text-sm font-semibold tracking-[0.18em] text-primary/70">{step.number}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-serif text-2xl leading-tight sm:text-3xl">{step.title}</span>
                    <span className="mt-2 block text-sm leading-6 text-muted-foreground">{step.description}</span>
                  </span>
                  <ArrowRight className="mt-2 h-5 w-5 shrink-0 text-primary transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </button>
              ))}
            </div>
            <Link
              href="/escolas"
              className="group mt-7 inline-flex min-h-11 items-center gap-2 self-start text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Conhecer as escolas
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-focus-visible:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

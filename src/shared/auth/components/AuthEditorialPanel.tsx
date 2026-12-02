import Image from "next/image";
import { AuthGeometry } from "./AuthGeometry";

export function AuthEditorialPanel() {
  return (
    <aside
      aria-label="United Team — servir com propósito"
      className="relative isolate min-[68.75rem]:static"
    >
      <AuthGeometry />
      <div className="absolute inset-0 -z-10 overflow-hidden bg-editorial-deep min-[68.75rem]:-top-24 min-[68.75rem]:-bottom-12 min-[68.75rem]:left-0 min-[68.75rem]:w-full min-[68.75rem]:[clip-path:url(#auth-photo-curve)]">
        <div
          data-auth-photo
          className="absolute inset-y-0 right-0 w-[80%] [mask-image:linear-gradient(90deg,transparent,#000_15%,#000)] sm:w-[66%] min-[68.75rem]:left-[15%] min-[68.75rem]:w-[51%]"
        >
          <Image
            src="/images/editorial-official/placeholder.webp"
            alt="Mãos de integrantes da United segurando crachás com a mensagem Como posso te servir?"
            fill
            priority
            sizes="(min-width: 1100px) 51vw, (min-width: 640px) 66vw, 80vw"
            className="object-cover object-[50%_48%] min-[68.75rem]:object-[50%_49%]"
          />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#0d2930_0%,#0d2930f2_40%,#0d2930b3_64%,#0d293026_85%,transparent_100%)] min-[68.75rem]:bg-[linear-gradient(90deg,#0d2930fa_0%,#0d2930e6_24%,#0d293073_40%,#0d293000_62%)]" />
        <div className="absolute inset-0 bg-linear-to-t from-editorial-deep/30 via-transparent to-transparent" />
      </div>
      <div className="relative z-10 px-6 pt-6 pb-8 text-editorial-light sm:px-[5.5vw] sm:pt-12 sm:pb-16 min-[68.75rem]:pt-[clamp(64px,9vh,100px)] min-[68.75rem]:pb-24">
        <div data-auth-headline>
          <span
            aria-hidden="true"
            className="mb-4 block h-0.5 w-11 bg-editorial-light sm:mb-6"
          />
          <p className="font-editorial text-[42px] leading-none font-normal tracking-[-0.045em] italic sm:text-[60px] min-[68.75rem]:text-[clamp(60px,5vw,80px)]">
            United Team
          </p>
        </div>
        <blockquote
          data-auth-verse
          className="mt-4 max-w-[250px] sm:mt-6 sm:max-w-[350px] min-[68.75rem]:max-w-[clamp(310px,26vw,420px)]"
        >
          <p className="font-editorial text-[19px] leading-[1.27] italic sm:text-[25px] min-[68.75rem]:text-[clamp(25px,1.88vw,30px)]">
            Cada um exerça o dom que recebeu para servir aos outros,
            administrando fielmente a graça de Deus em suas múltiplas formas.
          </p>
          <cite className="mt-4 block text-[11px] leading-5 font-semibold tracking-[0.2em] not-italic sm:mt-7 sm:text-sm">
            1 PEDRO 4:10
          </cite>
          <span
            aria-hidden="true"
            className="mt-4 block h-px w-9 bg-editorial-light"
          />
        </blockquote>
      </div>
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 390 32"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -bottom-px left-0 z-10 h-7 w-full fill-editorial-paper min-[68.75rem]:hidden"
      >
        <path d="M0 18 C75 2 140 28 215 14 S330 5 390 19 V32 H0Z" />
      </svg>
    </aside>
  );
}

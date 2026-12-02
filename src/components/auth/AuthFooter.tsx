export function AuthFooter() {
  return (
    <footer className="relative z-10 mt-auto shrink-0 bg-editorial-footer px-6 pt-5 pb-[max(20px,env(safe-area-inset-bottom))] text-center text-[10px] leading-5 font-medium tracking-[0.2em] text-editorial-light sm:pt-7 sm:text-[11px] min-[68.75rem]:mt-0 min-[68.75rem]:pt-2">
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 1648 130"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -top-[39px] left-0 h-10 w-full fill-editorial-footer"
      >
        <path d="M0 70 C240 -50 465 43 780 65 C1110 105 1320 -25 1648 25 V130 H0Z" />
        <path
          d="M0 70 C240 -50 465 43 780 65"
          className="fill-none stroke-editorial-paper/70"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <p className="relative">© {new Date().getFullYear()} IGREJA UNITED</p>
    </footer>
  );
}

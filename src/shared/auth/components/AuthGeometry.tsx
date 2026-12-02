export function AuthGeometry() {
  return (
    <>
      <svg
        aria-hidden="true"
        focusable="false"
        width="0"
        height="0"
        className="pointer-events-none absolute"
      >
        <defs>
          <clipPath id="auth-photo-curve" clipPathUnits="objectBoundingBox">
            <path
              transform="scale(0.000606796 0.001077586)"
              d="M0 0 H1020 C885 150 927 290 950 400 C1012 587 922 735 780 865 C510 920 265 850 0 928Z"
            />
          </clipPath>
        </defs>
      </svg>
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 1648 190"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -top-24 left-0 z-0 hidden h-[min(16vh,145px)] w-full fill-editorial-paper min-[68.75rem]:block"
      >
        <path d="M0 0 H1648 V115 C1280 145 1060 92 820 78 C520 68 260 198 0 78Z" />
      </svg>
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 1648 230"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -top-16 left-0 z-0 h-[105px] w-full fill-none stroke-editorial-gold opacity-85 sm:top-[-92px] sm:h-[190px] min-[68.75rem]:top-[-96px] min-[68.75rem]:h-[205px]"
      >
        <path
          d="M180 120 C565 285 850 125 1080 48 S1340 -15 1450 -35"
          strokeWidth="1.3"
          vectorEffect="non-scaling-stroke"
          strokeLinecap="round"
        />
      </svg>
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 390 24"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -top-px left-0 z-0 h-5 w-full fill-editorial-paper min-[68.75rem]:hidden"
      >
        <path d="M0 0 H390 V5 C260 20 140 -8 0 8Z" />
      </svg>
    </>
  );
}

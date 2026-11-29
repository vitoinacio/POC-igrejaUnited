export function GoldOrbit({ closing = false }: { closing?: boolean }) {
  return (
    <svg
      className={closing ? "px-closing-orbit" : "px-orbit"}
      viewBox={closing ? "0 0 400 300" : "0 0 500 500"}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        className="px-orbit-path"
        pathLength="1"
        d={
          closing
            ? "M399 2 C260 86 300 205 96 298"
            : "M498 14 C350 52 250 160 173 231 S95 385 104 498"
        }
      />
      {!closing && (
        <circle className="px-orbit-point" cx="310" cy="117" r="2.4" />
      )}
    </svg>
  );
}

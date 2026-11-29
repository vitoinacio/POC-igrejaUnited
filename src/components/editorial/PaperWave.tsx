import { wavePaths } from "./wave-paths";
export function PaperWave({
  shape = "b",
  color,
}: {
  shape?: "a" | "b";
  color: string;
}) {
  return (
    <svg
      className="organic-wave px-wave"
      viewBox="0 0 1440 64"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path fill={color} d={wavePaths[shape]} />
    </svg>
  );
}

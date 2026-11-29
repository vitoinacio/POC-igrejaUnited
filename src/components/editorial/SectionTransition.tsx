import type { CSSProperties, ReactNode } from "react";
import { wavePaths } from "./wave-paths";
/** The incoming section owns its curved edge and its complete background. */
export function SectionTransition({
  children,
  shape = "b",
}: {
  children?: ReactNode;
  shape?: keyof typeof wavePaths;
}) {
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 64" preserveAspectRatio="none"><path fill="black" d="' +
    wavePaths[shape] +
    '"/></svg>';
  const mask = 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';
  return (
    <div
      className="section-transition"
      aria-hidden="true"
      style={{ "--section-wave-mask": mask } as CSSProperties}
    >
      {children}
    </div>
  );
}

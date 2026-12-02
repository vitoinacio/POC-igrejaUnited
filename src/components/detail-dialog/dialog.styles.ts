// Static Tailwind compositions preserve the approved design and responsive states.
export const dialogStyles = {
  editorialDialog: [
    `[@media(prefers-reduced-motion:_reduce)]:[&]:[animation:none]!`,
    `[@media(prefers-reduced-motion:_reduce)]:[&]:[transition:none]!`,
  ].join(" "),
  editorialBackdrop: [
    `[@media(prefers-reduced-motion:_reduce)]:[&]:[animation:none]!`,
    `[@media(prefers-reduced-motion:_reduce)]:[&]:[transition:none]!`,
  ].join(" "),
} as const;

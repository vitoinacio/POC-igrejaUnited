import type { LucideIcon } from "lucide-react";

interface AuthFormHeadingProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export function AuthFormHeading({
  icon: Icon,
  title,
  description,
}: AuthFormHeadingProps) {
  return (
    <div className="mb-7 text-center">
      <div className="mx-auto mb-5 grid size-14 place-items-center rounded-full bg-editorial-soft min-[68.75rem]:size-[72px]">
        <Icon
          aria-hidden="true"
          strokeWidth={1.6}
          className="size-7 min-[68.75rem]:size-9"
        />
      </div>
      <h1
        id="auth-title"
        className="font-editorial text-[34px] leading-[1.05] font-normal tracking-[-0.045em] italic min-[68.75rem]:text-[clamp(38px,3.33vw,48px)]"
      >
        {title}
      </h1>
      <p className="mt-3 text-[15px] leading-[1.5] text-editorial-muted min-[68.75rem]:text-[17px]">
        {description}
      </p>
    </div>
  );
}

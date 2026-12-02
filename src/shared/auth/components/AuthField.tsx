import type { ComponentProps, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface AuthFieldProps extends Omit<ComponentProps<"input">, "size"> {
  id: string;
  label: string;
  icon: LucideIcon;
  error?: string;
  action?: ReactNode;
}

export function AuthField({
  id,
  label,
  icon: Icon,
  error,
  action,
  ...props
}: AuthFieldProps) {
  return (
    <div>
      <Label
        htmlFor={id}
        className="mb-2 block text-sm leading-5 font-semibold min-[68.75rem]:text-base"
      >
        {label}
      </Label>
      <div className="relative">
        <Icon
          aria-hidden="true"
          strokeWidth={1.6}
          className="pointer-events-none absolute top-1/2 left-[18px] z-10 size-5 -translate-y-1/2"
        />
        <Input
          {...props}
          id={id}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cn(
            "h-[50px] rounded-full border-editorial-deep/25 bg-transparent pr-[18px] pl-[50px] font-functional text-base text-editorial-deep placeholder:text-editorial-muted/80 outline-none transition-[border-color,box-shadow] duration-[180ms] focus-visible:border-editorial-deep focus-visible:ring-2 focus-visible:ring-editorial-deep/20 aria-invalid:border-editorial-error aria-invalid:ring-0 aria-invalid:focus-visible:ring-editorial-error/20 md:text-base min-[68.75rem]:h-12",
            action && "pr-14",
          )}
        />
        {action}
      </div>
      {error && (
        <p
          id={`${id}-error`}
          aria-live="polite"
          className="mt-2 text-[13px] leading-5 text-editorial-error"
        >
          {error}
        </p>
      )}
    </div>
  );
}

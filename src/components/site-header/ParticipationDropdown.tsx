"use client";
import Link from "next/link";
import { useState } from "react";
import { Popover } from "@base-ui/react/popover";
import { participationNavigation } from "./participation-navigation";
export function ParticipationDropdown({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger
        className="participation-trigger"
        data-active={
          participationNavigation.some((item) => item.href === pathname) ||
          undefined
        }
      >
        Faça parte <span aria-hidden="true">⌄</span>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner
          sideOffset={20}
          align="center"
          className="editorial-popover-positioner"
        >
          <Popover.Popup className="editorial-popover">
            <nav aria-label="Faça parte">
              {participationNavigation.map(({ href, label, description }) => (
                <Link
                  key={href}
                  href={href}
                  aria-current={pathname === href ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  <strong>
                    {label}
                    <span aria-hidden="true">↗</span>
                  </strong>
                  <small>{description}</small>
                </Link>
              ))}
            </nav>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}

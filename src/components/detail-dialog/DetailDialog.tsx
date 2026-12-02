"use client";
import { dialogStyles } from "@/components/detail-dialog/dialog.styles";
import { continuityStyles } from "@/components/editorial/continuity.styles";
import { cn } from "@/lib/utils";
import { Dialog } from "@base-ui/react/dialog";
import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
interface DialogAction {
  href: string;
  label: string;
  external?: boolean;
}
interface DetailDialogProps {
  title: string;
  description: string;
  eyebrow?: string;
  details?: readonly string[];
  action?: DialogAction;
  actions?: readonly DialogAction[];
  image?: { src: string; alt: string };
  className?: string;
  children: ReactNode;
  content?: ReactNode;
}
export function DetailDialog({
  title,
  description,
  eyebrow = "IGREJA UNITED",
  details,
  action,
  actions,
  image,
  className,
  children,
  content,
}: DetailDialogProps) {
  const links = actions ?? (action ? [action] : []);
  return (
    <Dialog.Root>
      <Dialog.Trigger className={className}>{children}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop
          className={cn("editorial-backdrop", dialogStyles.editorialBackdrop)}
        />
        <Dialog.Popup
          className={cn(
            "editorial-dialog min-w-0 [overflow-wrap:anywhere]",
            continuityStyles.editorialDialog,
            dialogStyles.editorialDialog,
          )}
        >
          <Dialog.Close aria-label="Fechar detalhes" className="dialog-close">
            ×
          </Dialog.Close>
          {image && (
            <div className="dialog-image">
              <Image
                unoptimized
                src={image.src}
                alt={image.alt}
                width={640}
                height={300}
              />
            </div>
          )}
          <p className="px-eyebrow">{eyebrow}</p>
          <Dialog.Title>{title}</Dialog.Title>
          <Dialog.Description>{description}</Dialog.Description>
          {details && (
            <ul>
              {details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          )}
          {content}
          {links.length > 0 && (
            <div className="dialog-actions">
              {links.map((link) => (
                <Dialog.Close
                  key={link.href}
                  render={
                    <Link
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noopener noreferrer" : undefined}
                      className="px-btn px-btn-dark"
                    />
                  }
                >
                  {link.label}
                  <span aria-hidden="true">↗</span>
                </Dialog.Close>
              ))}
            </div>
          )}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

"use client";

import { ChevronDown } from "lucide-react";
import { useId, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Secondary content: always there on wider screens, behind one tap on phones. */
export function MobileMore({
  label,
  className,
  buttonClassName,
  children,
}: {
  label: string;
  className?: string;
  buttonClassName?: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <>
      {open ? null : (
        <button
          type="button"
          aria-expanded={false}
          aria-controls={id}
          onClick={() => setOpen(true)}
          className={cn(
            "flex w-full items-center justify-between gap-4 py-4 text-left text-base font-medium active:opacity-60 sm:hidden",
            buttonClassName,
          )}
        >
          {label}
          <ChevronDown className="size-5 text-muted-foreground" aria-hidden="true" />
        </button>
      )}
      <div id={id} className={cn(open ? "" : "max-sm:hidden", className)}>
        {children}
      </div>
    </>
  );
}

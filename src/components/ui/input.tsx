import * as React from "react";

import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type = "text", ...props }, ref) => {
    return (
      <input
        ref={ref}
        type={type}
        className={cn(
          "flex h-9 w-full rounded-[4px] border border-[var(--color-gray-200)] bg-[var(--color-gray-100)] px-3 py-2 text-[13px] text-[var(--color-ink)] outline-none transition-colors duration-150 placeholder:text-[var(--color-gray-400)] focus:border-[var(--color-primary)]",
          className,
        )}
        {...props}
      />
    );
  },
);

Input.displayName = "Input";

export { Input };


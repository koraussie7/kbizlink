import * as React from "react";

import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type = "text", ...props }, ref) => {
    return (
      <input
        ref={ref}
        type={type}
        className={cn(
          "flex h-12 w-full rounded-[8px] border border-[var(--color-gray-200)] bg-white px-4 py-3 text-[16px] text-[var(--color-ink)] outline-none transition-colors duration-150 placeholder:text-[var(--color-gray-400)] focus:border-[var(--color-primary)]",
          className,
        )}
        {...props}
      />
    );
  },
);

Input.displayName = "Input";

export { Input };

import { InputHTMLAttributes, forwardRef } from "react";

export const Checkbox = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ ...props }, ref) => (
    <input
      ref={ref}
      type="checkbox"
      className="h-4 w-4 rounded border-[--border] text-[--primary-color] focus:ring-[--primary-color]"
      {...props}
    />
  )
);
Checkbox.displayName = "Checkbox";

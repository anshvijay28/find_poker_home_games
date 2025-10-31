import React from "react";

type CheckboxProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> & {
  label?: string;
};

export function Checkbox({ label, className = "", ...props }: CheckboxProps) {
  return (
    <label className="inline-flex items-center gap-2 text-sm text-zinc-700">
      <input
        type="checkbox"
        className={`h-4 w-4 rounded border-zinc-300 text-[color:var(--felt-green)] focus:ring-felt ${className}`}
        {...props}
      />
      {label}
    </label>
  );
}



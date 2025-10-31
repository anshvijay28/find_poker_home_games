import React from "react";

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  id: string;
};

export function Input({ label, id, className = "", ...props }: InputProps) {
  return (
    <div>
      {label && (
        <label htmlFor={id} className="mb-1 block text-sm font-medium text-black">
          {label}
        </label>
      )}
      <input
        id={id}
        className={`w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-black outline-none ring-felt/30 focus:ring-2 ${className}`}
        {...props}
      />
    </div>
  );
}



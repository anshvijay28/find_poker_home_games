import React from "react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "outline";
  fullWidth?: boolean;
};

export function Button({ variant = "primary", fullWidth, className = "", ...props }: ButtonProps) {
  const base = "rounded-lg px-4 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 transition";
  const primary = "bg-felt text-white shadow hover:opacity-95 focus:ring-felt/40";
  const outline = "border border-zinc-200 bg-white text-black hover:bg-zinc-50 focus:ring-felt/40";
  const width = fullWidth ? "w-full" : "";
  const styles = `${base} ${variant === "primary" ? primary : outline} ${width} ${className}`;
  return <button className={styles} {...props} />;
}



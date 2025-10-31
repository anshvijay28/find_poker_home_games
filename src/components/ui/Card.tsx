import React from "react";

export function Card({ className = "", ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`rounded-2xl border border-felt/25 bg-white p-6 shadow-md ${className}`} {...props} />
  );
}



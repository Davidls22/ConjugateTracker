import type { InputHTMLAttributes } from "react";

export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  const { className = "", ...rest } = props;
  return (
    <input
      className={`w-full rounded-lg border px-3 py-2 outline-none focus:ring ${className}`}
      {...rest}
    />
  );
}

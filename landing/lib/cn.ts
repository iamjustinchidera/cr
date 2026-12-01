import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export const cn = (...i: ClassValue[]) => twMerge(clsx(i));

export const short = (a?: string | null, n = 4) =>
  a ? `${a.slice(0, n + 2)}…${a.slice(-n)}` : "";

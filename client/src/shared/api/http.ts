import { token } from "../auth/token";

const URL = import.meta.env.VITE_API_URL as string;

type JsonValue =
  | string
  | number
  | boolean
  | null
  | JsonValue[]
  | { [key: string]: JsonValue };

export async function http<T>(
  path: string,
  init?: RequestInit & { json?: JsonValue },
): Promise<T> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(init?.headers as Record<string, string> | undefined),
  };

  const t = token.get();
  if (t) headers.Authorization = `Bearer ${t}`;

  const res = await fetch(`${URL}${path}`, {
    ...init,
    headers,
    body: init?.json !== undefined ? JSON.stringify(init.json) : init?.body,
  });

  if(!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(text || `HTTP ${res.status}`);
  }

  return (await res.json()) as T;
}

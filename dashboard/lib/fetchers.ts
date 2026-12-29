import type { ApiResponse } from "@/lib/types/api";

function getBaseUrl() {
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";
}

export async function fetchApi<T>(endpoint: string): Promise<T> {
  const url = endpoint.startsWith("http")
    ? endpoint
    : `${getBaseUrl()}${endpoint}`;
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error(`Failed to fetch ${endpoint}`);
  const json: ApiResponse<T> = await res.json();
  return json.data;
}

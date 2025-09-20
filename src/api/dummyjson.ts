import type { UsersResponse } from "../types";

type Params = {
  q?: string;
  page: number;
  limit?: number;
  signal?: AbortSignal;
};

const API = "https://dummyjson.com";

const buildUrl = ({ q, page, limit = 10 }: Params) => {
  const skip = (page - 1) * limit;
  const qs = new URLSearchParams({ limit: String(limit), skip: String(skip) });
  return q && q.trim()
    ? `${API}/users/search?${qs}&q=${encodeURIComponent(q.trim())}`
    : `${API}/users?${qs}`;
};

export async function fetchUsers(params: Params): Promise<UsersResponse> {
  const res = await fetch(buildUrl(params), { signal: params.signal });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

import { useEffect, useMemo, useRef, useState } from "react";
import { fetchUsers } from "../api/dummyjson.ts";
import type { User } from "../types";

export function useUsers(q: string, page: number, pageSize = 10) {
  const [data, setData] = useState<User[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const params = useMemo(() => ({ q, page, limit: pageSize }), [q, page, pageSize]);

  useEffect(() => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setError(null);

    fetchUsers({ ...params, signal: controller.signal })
      .then((res) => {
        setData(res.users);
        setTotal(res.total);
      })
      .catch((e: any) => {
        if (e?.name !== "AbortError")
          setError("No fue posible obtener los usuarios. Intente nuevamente.");
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [params]);

  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  return { data, total, totalPages, loading, error };
}

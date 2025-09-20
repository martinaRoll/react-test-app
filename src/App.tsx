import { useEffect, useMemo, useState } from "react";
import { Container, Stack, Typography, Box, Alert, CircularProgress } from "@mui/material";

import Searchbar from "./components/Searchbar.tsx";
import UsersTable from "./components/Table.tsx";
import Pagination from "./components/Pagination.tsx";
import Modal from "./components/Modal.tsx";
import type { User } from "./types";
import { useDebouncedValue } from "./hooks/useDebouncedValue.ts";
import { useUsers } from "./hooks/useUsers.ts";

const PAGE_SIZE = 10;

export default function App() {
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<User | null>(null);
  const debouncedQ = useDebouncedValue(q, 450);
  const { data: users, totalPages, loading, error } = useUsers(debouncedQ, page, PAGE_SIZE);

  useEffect(() => {
    setPage(1);
  }, [q]);

  useEffect(() => {
    const params = new URLSearchParams();
    if (debouncedQ) params.set("q", debouncedQ);
    if (page > 1) params.set("page", String(page));
    window.history.replaceState(null, "", `${window.location.pathname}?${params.toString()}`);
  }, [debouncedQ, page]);

  const title = useMemo(
    () => (
      <Stack
        direction={{ xs: "column", sm: "row" }}
        alignItems={{ xs: "flex-start", sm: "flex-end" }}
        justifyContent="space-between"
        spacing={2}
        sx={{ mb: 2 }}
      >
        <Typography variant="h5"> USUARIOS </Typography>
        <Searchbar value={q} onChange={setQ} />
      </Stack>
    ),
    [q]
  );

  return (
    <>
      <Container maxWidth="lg" sx={{ py: 3 }}>
        {title}

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", my: 4 }}>
            <CircularProgress size={28} />
          </Box>
        ) : (
          <>
            <UsersTable users={users} onOpen={setSelected} />

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                mt: 1.5,
              }}
            >
              <Box />
              <Pagination
                page={page}
                totalPages={totalPages}
                onPrev={() => setPage((p) => Math.max(1, p - 1))}
                onNext={() => setPage((p) => Math.min(totalPages, p + 1))}
              />
            </Box>

            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ display: "block", textAlign: "right", mt: 1 }}
            >
              Mostrando {PAGE_SIZE} items por página
            </Typography>
          </>
        )}
      </Container>

      <Modal user={selected} onClose={() => setSelected(null)} />
    </>
  );
}

import { Stack, Typography, Button } from "@mui/material";

type Props = {
  page: number;
  totalPages: number;
  onPrev: () => void;
  onNext: () => void;
};

export default function Pagination({ page, totalPages, onPrev, onNext }: Props) {
  return (
    <Stack direction="row" spacing={1} alignItems="center" justifyContent="center">
      <Button size="small" variant="outlined" onClick={onPrev} disabled={page <= 1}>
        ‹
      </Button>
      <Typography
        variant="body2"
        sx={{
          px: 1.5,
          py: 0.5,
          border: 1,
          borderColor: "divider",
          borderRadius: 1,
          minWidth: 28,
          textAlign: "center",
        }}
        aria-current="page"
      >
        {page}
      </Typography>
      <Button size="small" variant="outlined" onClick={onNext} disabled={page >= totalPages}>
        ›
      </Button>
      <Typography variant="body2" color="text.secondary">
        of {totalPages} pages
      </Typography>
    </Stack>
  );
}

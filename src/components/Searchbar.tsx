import { TextField } from "@mui/material";
import { useMemo } from "react";

type Props = {
  value: string;
  onChange: (val: string) => void;
};

const NAME_REGEX = /^[\p{L}\s'.-]{0,50}$/u;

export default function Searchbar({ value, onChange }: Props) {
  const isValid = useMemo(() => NAME_REGEX.test(value), [value]);

  return (
    <TextField
      size="small"
      label="Buscar por nombre"
      placeholder="Ej: John, Jane…"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      error={!isValid}
      helperText={!isValid ? "Solo letras, espacios y ' . - (máx. 50)" : " "}
    />
  );
}

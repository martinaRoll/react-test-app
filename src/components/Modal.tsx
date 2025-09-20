import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
} from "@mui/material";
import type { User } from "../types";

type Props = {
  user: User | null;
  onClose: () => void;
};

export default function Modal({ user, onClose }: Props) {
  const open = Boolean(user);
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{user ? `${user.firstName} ${user.lastName}` : "Usuario"}</DialogTitle>

      <DialogContent dividers>
        <Typography variant="body2">
          <b>Género:</b> {user?.gender ?? "—"}
        </Typography>
        <Typography variant="body2">
          <b>Teléfono:</b> {user?.phone ?? "—"}
        </Typography>
        <Typography variant="body2">
          <b>Fecha de nacimiento:</b> {user?.birthDate ?? "—"}
        </Typography>
        <Typography variant="body2">
          <b>Usuario:</b> {user?.username ?? "—"}
        </Typography>
      </DialogContent>

      <DialogActions>
        <Button variant="outlined" onClick={onClose}>
          Cerrar
        </Button>
      </DialogActions>
    </Dialog>
  );
}

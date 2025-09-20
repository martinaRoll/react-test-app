import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import type { User } from "../types";

type Props = {
  users: User[];
  onOpen: (u: User) => void;
};

export default function UsersTable({ users, onOpen }: Props) {
  return (
    <TableContainer component={Paper} variant="outlined">
      <Table size="small">
        <TableHead>
          <TableRow sx={{ bgcolor: "black" }}>
            {["#", "Nombre Completo", "Email", "Rol", "Edad"].map((h) => (
              <TableCell key={h} sx={{ color: "white", fontWeight: "bold" }}>
                {h}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>

        <TableBody>
          {users.map((u, i) => {
            const isAdmin = u.role.toLowerCase() === "admin";
            const bold = isAdmin ? { fontWeight: "bold" } : undefined;

            return (
              <TableRow key={u.id} hover>
                <TableCell>{i + 1}</TableCell>

                <TableCell sx={bold}>
                  <button
                    onClick={() => onOpen(u)}
                    style={{
                      background: "none",
                      border: "none",
                      padding: 0,
                      cursor: "pointer",
                      font: "inherit",
                    }}
                    title="Ver más información"
                  >
                    {u.firstName} {u.lastName}
                  </button>
                </TableCell>

                <TableCell sx={bold}>{u.email}</TableCell>
                <TableCell sx={bold}>{u.role}</TableCell>
                <TableCell sx={bold}>{u.age}</TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

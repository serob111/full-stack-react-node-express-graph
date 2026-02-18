import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Typography } from "@mui/material";
import type { RemovePlayerDialogProps } from "../../types/team";

export function RemovePlayerDialog({ open, player, onClose, onConfirm }: RemovePlayerDialogProps) {
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle>Remove from transfer list</DialogTitle>
      <DialogContent sx={{ pt: 2 }}>
        <Typography variant="body2" color="text.secondary">
          {player
            ? `Remove ${player.firstName} ${player.lastName} from the transfer list?`
            : "Remove player from transfer list?"}
        </Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" color="warning" onClick={onConfirm}>
          Remove
        </Button>
      </DialogActions>
    </Dialog>
  );
}
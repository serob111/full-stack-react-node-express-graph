import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Stack, TextField, Typography } from "@mui/material";
import type { SellPlayerDialogProps } from "../../types/team";


export function SellPlayerDialog({
  open,
  player,
  askingPrice,
  onChangeAskingPrice,
  onClose,
  onConfirm,
}: SellPlayerDialogProps) {
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle>List player for transfer</DialogTitle>
      <DialogContent sx={{ pt: 2 }}>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <Typography variant="body2" color="text.secondary">
            {player
              ? `Set asking price for ${player.firstName} ${player.lastName}.`
              : "Set asking price."}
          </Typography>
          <TextField
            label="Asking price"
            type="number"
            value={askingPrice}
            onChange={(event) => onChangeAskingPrice(event.target.value)}
            fullWidth
          />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" color="error" onClick={onConfirm}>
          List
        </Button>
      </DialogActions>
    </Dialog>
  );
}

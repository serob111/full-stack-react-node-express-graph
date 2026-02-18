import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Stack, TextField } from "@mui/material";
import type { EditPlayerDialogProps } from "../../types/team";


export function EditPlayerDialog({
  open,
  firstName,
  lastName,
  country,
  onChangeFirstName,
  onChangeLastName,
  onChangeCountry,
  onClose,
  onSave,
}: EditPlayerDialogProps) {
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Edit player</DialogTitle>
      <DialogContent sx={{ pt: 2 }}>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <TextField label="First name" value={firstName} onChange={(event) => onChangeFirstName(event.target.value)} fullWidth />
          <TextField label="Last name" value={lastName} onChange={(event) => onChangeLastName(event.target.value)} fullWidth />
          <TextField label="Country" value={country} onChange={(event) => onChangeCountry(event.target.value)} fullWidth />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={onSave}>
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
}

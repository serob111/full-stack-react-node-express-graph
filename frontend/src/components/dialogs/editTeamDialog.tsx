import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Stack, TextField } from "@mui/material";
import type { EditTeamDialogProps } from "../../types/team";


export function EditTeamDialog({
  open,
  name,
  country,
  onChangeName,
  onChangeCountry,
  onClose,
  onSave,
}: EditTeamDialogProps) {
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Edit team</DialogTitle>
      <DialogContent sx={{ pt: 2 }}>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <TextField label="Team name" value={name} onChange={(event) => onChangeName(event.target.value)} fullWidth />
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



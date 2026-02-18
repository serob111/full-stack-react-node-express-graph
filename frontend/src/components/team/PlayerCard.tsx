import { Avatar, Box, Button, Chip, Paper, Stack, Typography } from "@mui/material";
import { countryWithFlag } from "../../utils/country";
import { formatCurrency } from "../../utils/format";
import { positionCode, positionLabel } from "../../utils/position";
import type {  PlayerCardProps } from "../../types/team";



export function PlayerCard({ player, listedPrice, onEdit, onSell, onRemove }: PlayerCardProps) {
  return (
    <Paper sx={{ p: 2 }}>
      <Stack direction={{ xs: "column", sm: "row" }} spacing={2} alignItems="center">
        <Box sx={{ position: "relative" }}>
          <Avatar sx={{ width: 72, height: 72, bgcolor: "grey.300" }} />
          <Chip
            label={positionCode(player.position)}
            size="small"
            sx={{
              position: "absolute",
              bottom: -6,
              right: -6,
              bgcolor: "error.dark",
              color: "white",
              fontWeight: 700,
            }}
          />
        </Box>
        <Box sx={{ flex: 1 }}>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            {player.firstName} {player.lastName}, {player.age}
          </Typography>
          <Typography variant="subtitle1">{countryWithFlag(player.country)}</Typography>
          <Typography variant="body2" color="text.secondary">
            {positionLabel(player.position)}
          </Typography>
        </Box>
        <Stack direction="row" spacing={2} alignItems="center">
          <Typography sx={{ fontWeight: 700, color: "success.main" }}>
            {formatCurrency(player.marketValue)}
          </Typography>
          {listedPrice != null ? (
            <Typography variant="body2" color="text.secondary">
              Listed: {formatCurrency(listedPrice)}
            </Typography>
          ) : null}
          <Button variant="outlined" onClick={() => onEdit(player)}>
            Edit
          </Button>
          {listedPrice != null ? (
            <Button variant="text" color="warning" onClick={() => onRemove(player)}>
              Remove
            </Button>
          ) : (
            <Button variant="text" color="error" onClick={() => onSell(player)}>
              Sell
            </Button>
          )}
        </Stack>
      </Stack>
    </Paper>
  );
}

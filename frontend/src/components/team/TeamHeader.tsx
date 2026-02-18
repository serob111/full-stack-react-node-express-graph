import { Box, Button, Stack, Typography } from "@mui/material";
import { formatCurrency } from "../../utils/format";

type TeamHeaderProps = {
  marketValue?: number | null;
  budgetVisible: boolean;
  onEditTeam: () => void;
};

export function TeamHeader({ marketValue, budgetVisible, onEditTeam }: TeamHeaderProps) {
  const valueText =
    budgetVisible && marketValue != null
      ? formatCurrency(marketValue)
      : budgetVisible
      ? "-"
      : "•••••••";

  return (
    <Stack direction={{ xs: "column", sm: "row" }} spacing={2} alignItems="center" sx={{ mb: 2 }}>
      <Typography variant="h6">
        Total team market value:{" "}
        <Box component="span" sx={{ fontWeight: 700, color: "success.main" }}>
          {valueText}
        </Box>
      </Typography>
      <Button variant="outlined" onClick={onEditTeam}>
        Edit team
      </Button>
    </Stack>
  );
}

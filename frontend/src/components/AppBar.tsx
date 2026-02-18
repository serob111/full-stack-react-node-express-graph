import { Link as RouterLink } from "react-router-dom";
import {
  AppBar as MuiAppBar,
  Box,
  Button,
  IconButton,
  Toolbar,
  Typography,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { formatCurrency } from "../utils/format";
import { countryWithFlag } from "../utils/country";
import type { AppBarProps } from "../types/appbar";


export function AppBar({
  teamName,
  teamCountry,
  budget,
  budgetVisible,
  onToggleBudget,
  onSignOut,
  links,
}: AppBarProps) {
  const budgetText =
    budgetVisible && budget != null ? formatCurrency(budget) : budgetVisible ? "-" : "•••••••";

  return (
    <MuiAppBar position="static">
      <Toolbar sx={{ gap: 2 }}>
        <Typography variant="h6" sx={{ fontWeight: 700 }}>
          ⚽ Soccer Manager
        </Typography>
        <Box sx={{ flexGrow: 1, textAlign: "center" }}>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            {countryWithFlag(teamCountry)} {teamName ?? "Team"}
          </Typography>
          <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 1 }}>
            <Typography variant="body2">{budgetText}</Typography>
            <IconButton color="inherit" size="small" onClick={onToggleBudget}>
              {budgetVisible ? <Visibility /> : <VisibilityOff />}
            </IconButton>
          </Box>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          {links.map((link) => (
            <Button
              key={link.to}
              component={RouterLink}
              to={link.to}
              color="inherit"
              sx={{ textTransform: "none" }}
            >
              {link.label}
            </Button>
          ))}
          <Button color="inherit" sx={{ textTransform: "none" }} onClick={onSignOut}>
            Sign Out
          </Button>
        </Box>
      </Toolbar>
    </MuiAppBar>
  );
}

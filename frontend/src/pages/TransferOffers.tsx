import { useMemo, useState } from "react";
import { useMutation, useQuery } from "@apollo/client/react";
import { BUY_PLAYER_MUTATION, TEAM_QUERY, TRANSFER_MARKET_QUERY } from "../lib/graphql";
import { AppBar } from "../components/AppBar";
import { useAuth } from "../context/AuthContext";
import { countryWithFlag } from "../utils/country";
import { formatCurrency } from "../utils/format";
import { positionCode, positionLabel } from "../utils/position";
import {
  Avatar,
  Box,
  Button,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  FormControlLabel,
  IconButton,
  InputAdornment,
  Paper,
  Radio,
  RadioGroup,
  Snackbar,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { Clear, FilterAlt, Search } from "@mui/icons-material";
import MuiAlert, { type AlertColor } from "@mui/material/Alert";
import { useDebounce } from "../hooks/useDebounce";
import type { BuyPlayerResponse, TransferMarketResponse, TransferOffer } from "../types/transfer";

export function TransferOffers() {
  const { signOut } = useAuth();
  const [budgetVisible, setBudgetVisible] = useState(true);
  const [searchInput, setSearchInput] = useState("");
  const [searchBy, setSearchBy] = useState<"player" | "team">("player");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [teamCountry, setTeamCountry] = useState("");
  const [playerCountry, setPlayerCountry] = useState("");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [selectedOffer, setSelectedOffer] = useState<TransferOffer | null>(null);
  const [snackbar, setSnackbar] = useState<{ message: string; severity: AlertColor } | null>(null);

  const debouncedSearch = useDebounce(searchInput, 300);

  const filter = useMemo(() => {
    const filterPayload: Record<string, string | number> = {};
    if (debouncedSearch.trim()) {
      if (searchBy === "player") {
        filterPayload.playerName = debouncedSearch.trim();
      } else {
        filterPayload.teamName = debouncedSearch.trim();
      }
    }
    const min = Number(minPrice);
    const max = Number(maxPrice);
    if (!Number.isNaN(min) && min > 0) filterPayload.minValueWithFee = Math.round(min);
    if (!Number.isNaN(max) && max > 0) filterPayload.maxValueWithFee = Math.round(max);

    if (playerCountry.trim()) {
      filterPayload.country = playerCountry.trim();
    } else if (teamCountry.trim()) {
      filterPayload.country = teamCountry.trim();
    }

    return Object.keys(filterPayload).length ? filterPayload : undefined;
  }, [debouncedSearch, searchBy, minPrice, maxPrice, teamCountry, playerCountry]);

  const {
    data: marketData,
    loading: marketLoading,
    error: marketError,
    refetch,
  } = useQuery<TransferMarketResponse>(TRANSFER_MARKET_QUERY, {
    variables: { filter },
  });

  const { data: teamData, refetch: refetchTeam } = useQuery<{
    getTeam: { name: string; country: string; budget: number };
  }>(TEAM_QUERY);

  const [buyPlayer] = useMutation<BuyPlayerResponse>(BUY_PLAYER_MUTATION);

  const offers = marketData?.transferMarket ?? [];
  const team = teamData?.getTeam;

  const openConfirm = (offer: TransferOffer) => {
    setSelectedOffer(offer);
    setConfirmOpen(true);
  };

  const onBuy = async () => {
    if (!selectedOffer) return;
    const { data: mutationData } = await buyPlayer({
      variables: { transferId: selectedOffer.id },
    });
    if (!mutationData?.buyPlayer.ok) {
      setSnackbar({
        message: mutationData?.buyPlayer.message ?? "Failed to buy player.",
        severity: "error",
      });
      return;
    }
    setSnackbar({ message: "Transfer completed.", severity: "success" });
    setConfirmOpen(false);
    await Promise.all([refetch(), refetchTeam()]);
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f6f7fb" }}>
      <AppBar
        teamName={team?.name}
        teamCountry={team?.country}
        budget={team?.budget}
        budgetVisible={budgetVisible}
        onToggleBudget={() => setBudgetVisible((prev) => !prev)}
        onSignOut={signOut}
        links={[{ label: "Team", to: "/team" }]}
      />

      <Container sx={{ py: 4 }}>
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
          Transfer offers
        </Typography>

        <Paper sx={{ p: 3, mb: 3 }}>
          <Stack spacing={2}>
            <TextField
              fullWidth
              placeholder="Search transfer offers"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setSearchInput("")} aria-label="Clear search">
                      <Clear />
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
            <Stack direction="row" spacing={1} alignItems="center" color="text.secondary">
              <FilterAlt fontSize="small" />
              <Typography variant="subtitle2">Filters</Typography>
            </Stack>
            <FormControl>
              <RadioGroup
                row
                name="searchBy"
                value={searchBy}
                onChange={(event) => setSearchBy(event.target.value as "player" | "team")}
              >
                <FormControlLabel value="player" control={<Radio />} label="Player name" />
                <FormControlLabel value="team" control={<Radio />} label="Team name" />
              </RadioGroup>
            </FormControl>
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: 2 }}>
              <Box>
                <TextField
                  fullWidth
                  label="Minimum price"
                  type="number"
                  placeholder="Minimum price"
                  value={minPrice}
                  onChange={(event) => setMinPrice(event.target.value)}
                />
              </Box>
              <Box>
                <TextField
                  fullWidth
                  label="Maximum price"
                  type="number"
                  placeholder="Maximum price"
                  value={maxPrice}
                  onChange={(event) => setMaxPrice(event.target.value)}
                />
              </Box>
              <Box>
                <TextField
                  fullWidth
                  label="Team country"
                  placeholder="Any"
                  value={teamCountry}
                  onChange={(event) => setTeamCountry(event.target.value)}
                />
              </Box>
              <Box>
                <TextField
                  fullWidth
                  label="Player country"
                  placeholder="Any"
                  value={playerCountry}
                  onChange={(event) => setPlayerCountry(event.target.value)}
                />
              </Box>
            </Box>
          </Stack>
        </Paper>

        {marketLoading ? <Typography>Loading transfer offers...</Typography> : null}
        {marketError ? (
          <Typography color="error" sx={{ mb: 2 }}>
            Failed to load transfer offers.
          </Typography>
        ) : null}

        <Stack spacing={2}>
          {offers.map((offer) => (
            <Paper key={offer.id} sx={{ p: 2 }}>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2} alignItems="center">
                <Box sx={{ position: "relative" }}>
                  <Avatar sx={{ width: 72, height: 72, bgcolor: "grey.300" }} />
                  <Box
                    sx={{
                      position: "absolute",
                      bottom: -6,
                      right: -6,
                      bgcolor: "error.dark",
                      color: "white",
                      px: 1,
                      py: 0.25,
                      borderRadius: 1,
                      fontWeight: 700,
                      fontSize: "0.75rem",
                    }}
                  >
                    {positionCode(offer.player.position)}
                  </Box>
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="h6" fontWeight={700}>
                    {offer.player.firstName} {offer.player.lastName}, {offer.player.age}
                  </Typography>
                  <Typography variant="subtitle1">{countryWithFlag(offer.player.country)}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Team: {offer.sellerTeam.name} ({countryWithFlag(offer.sellerTeam.country)})
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {positionLabel(offer.player.position)}
                  </Typography>
                  <Typography variant="body2">Asking price: {formatCurrency(offer.askingPrice)}</Typography>
                </Box>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Typography sx={{ fontWeight: 700, color: "success.main" }}>
                    {formatCurrency(offer.priceWithFee)}
                  </Typography>
                  <Button variant="text" color="success" onClick={() => openConfirm(offer)}>
                    Buy
                  </Button>
                </Stack>
              </Stack>
            </Paper>
          ))}
        </Stack>

        {!marketLoading && !offers.length ? (
          <Typography sx={{ mt: 2 }} color="text.secondary">
            No transfer offers found.
          </Typography>
        ) : null}

        <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
          <Button
            variant="text"
            onClick={() => {
              refetch();
              refetchTeam();
            }}
          >
            Refresh
          </Button>
        </Box>
      </Container>

      <Box sx={{ bgcolor: "primary.main", color: "white", py: 2, textAlign: "center" }}>
        Toptal Soccer Manager
      </Box>

      <Dialog open={confirmOpen} onClose={() => setConfirmOpen(false)} fullWidth maxWidth="xs">
        <DialogTitle>Confirm transfer</DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <Typography variant="body2" color="text.secondary">
            {selectedOffer
              ? `Buy ${selectedOffer.player.firstName} ${selectedOffer.player.lastName} for ${formatCurrency(
                  selectedOffer.priceWithFee
                )}?`
              : "Confirm purchase."}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmOpen(false)}>Cancel</Button>
          <Button variant="contained" color="success" onClick={onBuy}>
            Buy
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={Boolean(snackbar)}
        autoHideDuration={3000}
        onClose={() => setSnackbar(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <MuiAlert elevation={6} variant="filled" severity={snackbar?.severity ?? "info"}>
          {snackbar?.message ?? ""}
        </MuiAlert>
      </Snackbar>
    </Box>
  );
}

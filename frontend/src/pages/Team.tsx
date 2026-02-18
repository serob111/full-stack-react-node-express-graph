import { useMemo, useState } from "react";
import { useMutation, useQuery } from "@apollo/client/react";
import {
  LIST_PLAYER_FOR_TRANSFER_MUTATION,
  REMOVE_PLAYER_FROM_TRANSFER_MUTATION,
  TEAM_QUERY,
  TRANSFER_MARKET_QUERY,
  UPDATE_PLAYER_MUTATION,
  UPDATE_TEAM_MUTATION,
} from "../lib/graphql";
import { AppBar } from "../components/AppBar";
import { useAuth } from "../context/AuthContext";
import { positionCode, positionLabel } from "../utils/position";
import { Box, Container, Paper, Snackbar, Stack, Typography } from "@mui/material";
import MuiAlert, { type AlertColor } from "@mui/material/Alert";
import { TeamHeader } from "../components/team/TeamHeader";
import { SearchBar } from "../components/team/SearchBar";
import { PlayerCard } from "../components/team/PlayerCard";

import { useDebounce } from "../hooks/useDebounce";
import type {
  TeamResponse,
  TransferMarketResponse,
  ListPlayerResponse,
  RemovePlayerResponse,
  UpdatePlayerResponse,
  UpdateTeamResponse,
  Player,
} from "../types/team";
import { EditTeamDialog } from "../components/dialogs/editTeamDialog";
import { EditPlayerDialog } from "../components/dialogs/editPlayerDialog";
import { SellPlayerDialog } from "../components/dialogs/sellPlayerDialog";
import { RemovePlayerDialog } from "../components/dialogs/removePlayerDialog";

export function Team() {
  const { signOut } = useAuth();
  const { data, loading, error, refetch } = useQuery<TeamResponse>(TEAM_QUERY);
  const team = data?.getTeam;
  const { data: transferData, refetch: refetchTransfers } = useQuery<TransferMarketResponse>(
    TRANSFER_MARKET_QUERY,
    {
      skip: !team?.id,
    }
  );
  const [listPlayerForTransfer] = useMutation<ListPlayerResponse>(
    LIST_PLAYER_FOR_TRANSFER_MUTATION
  );
  const [removePlayerFromTransferList] = useMutation<RemovePlayerResponse>(
    REMOVE_PLAYER_FROM_TRANSFER_MUTATION
  );
  const [updatePlayer] = useMutation<UpdatePlayerResponse>(UPDATE_PLAYER_MUTATION);
  const [updateTeam] = useMutation<UpdateTeamResponse>(UPDATE_TEAM_MUTATION);
  const [budgetVisible, setBudgetVisible] = useState(true);
  const [searchInput, setSearchInput] = useState("");
  const [teamDialogOpen, setTeamDialogOpen] = useState(false);
  const [playerDialogOpen, setPlayerDialogOpen] = useState(false);
  const [sellDialogOpen, setSellDialogOpen] = useState(false);
  const [teamNameDraft, setTeamNameDraft] = useState("");
  const [teamCountryDraft, setTeamCountryDraft] = useState("");
  const [playerDraft, setPlayerDraft] = useState<Player | null>(null);
  const [playerFirstName, setPlayerFirstName] = useState("");
  const [playerLastName, setPlayerLastName] = useState("");
  const [playerCountry, setPlayerCountry] = useState("");
  const [sellPlayer, setSellPlayer] = useState<Player | null>(null);
  const [askingPriceDraft, setAskingPriceDraft] = useState("");
  const [snackbar, setSnackbar] = useState<{ message: string; severity: AlertColor } | null>(null);
  const [removeDialogOpen, setRemoveDialogOpen] = useState(false);
  const [removePlayer, setRemovePlayer] = useState<Player | null>(null);

  const debouncedSearch = useDebounce(searchInput, 300);

  const listedMap = useMemo(() => {
    if (!team?.id || !transferData?.transferMarket?.length) return new Map<string, number>();
    const map = new Map<string, number>();
    for (const transfer of transferData.transferMarket) {
      if (transfer.sellerTeam.id === team.id) {
        map.set(transfer.player.id, transfer.askingPrice);
      }
    }
    return map;
  }, [team?.id, transferData?.transferMarket]);

  const filteredPlayers = useMemo(() => {
    if (!team?.players) return [];
    if (!debouncedSearch.trim()) return team.players;
    const term = debouncedSearch.toLowerCase();
    return team.players.filter((player) => {
      const name = `${player.firstName} ${player.lastName}`.toLowerCase();
      return (
        name.includes(term) ||
        positionLabel(player.position).toLowerCase().includes(term) ||
        positionCode(player.position).toLowerCase().includes(term)
      );
    });
  }, [team?.players, debouncedSearch]);

  const refreshAll = async () => {
    await Promise.all([refetch(), refetchTransfers()]);
  };

  const onSellPlayer = async () => {
    if (!sellPlayer) return;
    const parsed = Number(askingPriceDraft);
    if (Number.isNaN(parsed) || parsed <= 0) {
      setSnackbar({ message: "Please enter a valid price.", severity: "error" });
      return;
    }
    const { data: mutationData } = await listPlayerForTransfer({
      variables: { playerId: sellPlayer.id, askingPrice: Math.round(parsed) },
    });
    if (!mutationData?.listPlayerForTransfer.ok) {
      setSnackbar({
        message: mutationData?.listPlayerForTransfer.message ?? "Failed to list player.",
        severity: "error",
      });
      return;
    }
    setSellDialogOpen(false);
    setSnackbar({ message: "Player listed for transfer.", severity: "success" });
    await refreshAll();
  };

  const openTeamDialog = () => {
    setTeamNameDraft(team?.name ?? "");
    setTeamCountryDraft(team?.country ?? "");
    setTeamDialogOpen(true);
  };

  const openPlayerDialog = (player: Player) => {
    setPlayerDraft(player);
    setPlayerFirstName(player.firstName);
    setPlayerLastName(player.lastName);
    setPlayerCountry(player.country);
    setPlayerDialogOpen(true);
  };

  const openSellDialog = (player: Player) => {
    setSellPlayer(player);
    setAskingPriceDraft(String(player.marketValue));
    setSellDialogOpen(true);
  };

  const openRemoveDialog = (player: Player) => {
    setRemovePlayer(player);
    setRemoveDialogOpen(true);
  };

  const onUpdateTeam = async () => {
    const { data: mutationData } = await updateTeam({
      variables: {
        name: teamNameDraft.trim() || null,
        country: teamCountryDraft.trim() || null,
      },
    });
    if (!mutationData?.updateTeam.ok) {
      setSnackbar({
        message: mutationData?.updateTeam.message ?? "Failed to update team.",
        severity: "error",
      });
      return;
    }
    setTeamDialogOpen(false);
    setSnackbar({ message: "Team updated.", severity: "success" });
    await refreshAll();
  };

  const onUpdatePlayer = async () => {
    if (!playerDraft) return;
    const { data: mutationData } = await updatePlayer({
      variables: {
        id: playerDraft.id,
        firstName: playerFirstName.trim() || null,
        lastName: playerLastName.trim() || null,
        country: playerCountry.trim() || null,
      },
    });
    if (!mutationData?.updatePlayer.ok) {
      setSnackbar({
        message: mutationData?.updatePlayer.message ?? "Failed to update player.",
        severity: "error",
      });
      return;
    }
    setPlayerDialogOpen(false);
    setSnackbar({ message: "Player updated.", severity: "success" });
    await refreshAll();
  };

  const onRemoveFromTransfer = async () => {
    if (!removePlayer) return;
    const { data: mutationData } = await removePlayerFromTransferList({
      variables: { playerId: removePlayer.id },
    });
    if (!mutationData?.removePlayerFromTransferList.ok) {
      setSnackbar({
        message:
          mutationData?.removePlayerFromTransferList.message ??
          "Failed to remove player from transfer list.",
        severity: "error",
      });
      return;
    }
    setRemoveDialogOpen(false);
    setSnackbar({ message: "Player removed from transfer list.", severity: "success" });
    await refreshAll();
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
        links={[{ label: "Transfer offers", to: "/transfer-offers" }]}
      />

      <Container sx={{ py: 4 }}>
        <TeamHeader
          marketValue={team?.value}
          budgetVisible={budgetVisible}
          onEditTeam={openTeamDialog}
        />

        <Paper sx={{ p: 2, mb: 3 }}>
          <SearchBar
            value={searchInput}
            placeholder="Search players"
            onChange={setSearchInput}
            onClear={() => setSearchInput("")}
          />
        </Paper>

        {loading ? <Typography>Loading team...</Typography> : null}
        {error ? (
          <Typography color="error" sx={{ mb: 2 }}>
            Failed to load team.
          </Typography>
        ) : null}

        <Stack spacing={2}>
          {filteredPlayers.map((player) => (
            <PlayerCard
              key={player.id}
              player={player}
              listedPrice={listedMap.get(player.id)}
              onEdit={openPlayerDialog}
              onSell={openSellDialog}
              onRemove={openRemoveDialog}
            />
          ))}
        </Stack>

        {!loading && !filteredPlayers.length ? (
          <Typography sx={{ mt: 2 }} color="text.secondary">
            No players found.
          </Typography>
        ) : null}
      </Container>

      <Box sx={{ bgcolor: "primary.main", color: "white", py: 2, textAlign: "center" }}>
        Toptal Soccer Manager
      </Box>

      <EditTeamDialog
        open={teamDialogOpen}
        name={teamNameDraft}
        country={teamCountryDraft}
        onChangeName={setTeamNameDraft}
        onChangeCountry={setTeamCountryDraft}
        onClose={() => setTeamDialogOpen(false)}
        onSave={onUpdateTeam}
      />

      <EditPlayerDialog
        open={playerDialogOpen}
        firstName={playerFirstName}
        lastName={playerLastName}
        country={playerCountry}
        onChangeFirstName={setPlayerFirstName}
        onChangeLastName={setPlayerLastName}
        onChangeCountry={setPlayerCountry}
        onClose={() => setPlayerDialogOpen(false)}
        onSave={onUpdatePlayer}
      />

      <SellPlayerDialog
        open={sellDialogOpen}
        player={sellPlayer}
        askingPrice={askingPriceDraft}
        onChangeAskingPrice={setAskingPriceDraft}
        onClose={() => setSellDialogOpen(false)}
        onConfirm={onSellPlayer}
      />

      <RemovePlayerDialog
        open={removeDialogOpen}
        player={removePlayer}
        onClose={() => setRemoveDialogOpen(false)}
        onConfirm={onRemoveFromTransfer}
      />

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


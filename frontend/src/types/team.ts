export type Player = {
  id: string;
  firstName: string;
  lastName: string;
  position: string;
  marketValue: number;
  country: string;
  age: number;
};

export type TeamResponse = {
  getTeam: {
    id: string;
    name: string;
    country: string;
    budget: number;
    value: number;
    players: Player[];
  };
};

export type TransferMarketResponse = {
  transferMarket: {
    id: string;
    askingPrice: number;
    player: { id: string };
    sellerTeam: { id: string };
  }[];
};

export type ListPlayerResponse = {
  listPlayerForTransfer: {
    ok: boolean;
    message?: string | null;
  };
};

export type RemovePlayerResponse = {
  removePlayerFromTransferList: {
    ok: boolean;
    message?: string | null;
  };
};

export type UpdatePlayerResponse = {
  updatePlayer: {
    ok: boolean;
    message?: string | null;
  };
};

export type UpdateTeamResponse = {
  updateTeam: {
    ok: boolean;
    message?: string | null;
  };
};

export type PlayerCardProps = {
  player: Player;
  listedPrice?: number;
  onEdit: (player: Player) => void;
  onSell: (player: Player) => void;
  onRemove: (player: Player) => void;
};

export type EditTeamDialogProps = {
  open: boolean;
  name: string;
  country: string;
  onChangeName: (value: string) => void;
  onChangeCountry: (value: string) => void;
  onClose: () => void;
  onSave: () => void;
};

export type EditPlayerDialogProps = {
  open: boolean;
  firstName: string;
  lastName: string;
  country: string;
  onChangeFirstName: (value: string) => void;
  onChangeLastName: (value: string) => void;
  onChangeCountry: (value: string) => void;
  onClose: () => void;
  onSave: () => void;
};

export type SellPlayerDialogProps = {
  open: boolean;
  player: Player | null;
  askingPrice: string;
  onChangeAskingPrice: (value: string) => void;
  onClose: () => void;
  onConfirm: () => void;
};

export type RemovePlayerDialogProps = {
  open: boolean;
  player: Player | null;
  onClose: () => void;
  onConfirm: () => void;
};

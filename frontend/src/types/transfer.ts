export type TransferOffer = {
  id: string;
  askingPrice: number;
  priceWithFee: number;
  player: {
    id: string;
    firstName: string;
    lastName: string;
    country: string;
    position: string;
    marketValue: number;
    age: number;
  };
  sellerTeam: {
    id: string;
    name: string;
    country: string;
  };
};

export type TransferMarketResponse = {
  transferMarket: TransferOffer[];
};

export type BuyPlayerResponse = {
  buyPlayer: {
    ok: boolean;
    message?: string | null;
  };
};
import { gql } from "graphql-tag";

export const queryTypeDefs = gql`
  type Query {
    _health: String!
    user: User!
    getTeam: Team!
    transferMarket(filter: MarketFilterInput): [TransferListing!]!
  }
`;

import { gql } from "graphql-tag";

export const coreTypeDefs = gql`
  type User {
    id: ID!
    email: String!
    team: Team
  }

  type Team {
    id: ID!
    name: String!
    country: String!
    budget: Int!
    value: Int!
    players: [Player!]!
  }

  type Player {
    id: ID!
    firstName: String!
    lastName: String!
    country: String!
    age: Int!
    marketValue: Int!
    position: Position!
    initialTeam: String
    team: Team!
  }

  type TransferListing {
    id: ID!
    askingPrice: Int!
    priceWithFee: Int!
    player: Player!
    sellerTeam: Team!
  }

`;

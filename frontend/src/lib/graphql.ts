import { gql } from "@apollo/client";

export const REGISTER_MUTATION = gql`
  mutation Register($email: String!, $password: String!) {
    register(email: $email, password: $password) {
      ok
      token
      userId
      message
    }
  }
`;

export const LOGIN_MUTATION = gql`
  mutation Login($email: String!, $password: String!) {
    login(email: $email, password: $password) {
      ok
      token
      userId
      message
    }
  }
`;

export const TEAM_QUERY = gql`
  query getTeam {
    getTeam {
      id
      name
      country
      budget
      value
      players {
        id
        firstName
        lastName
        position
        marketValue
        country
        age
      }
    }
  }
`;

export const TRANSFER_MARKET_QUERY = gql`
  query TransferMarket($filter: MarketFilterInput) {
    transferMarket(filter: $filter) {
      id
      askingPrice
      priceWithFee
      player {
        id
        firstName
        lastName
        country
        position
        marketValue
        age
      }
      sellerTeam {
        id
        name
        country
      }
    }
  }
`;

export const UPDATE_PLAYER_MUTATION = gql`
  mutation UpdatePlayer(
    $id: ID!
    $firstName: String
    $lastName: String
    $country: String
  ) {
    updatePlayer(id: $id, firstName: $firstName, lastName: $lastName, country: $country) {
      ok
      message
    }
  }
`;

export const LIST_PLAYER_FOR_TRANSFER_MUTATION = gql`
  mutation ListPlayerForTransfer($playerId: ID!, $askingPrice: Int!) {
    listPlayerForTransfer(playerId: $playerId, askingPrice: $askingPrice) {
      ok
      message
    }
  }
`;

export const REMOVE_PLAYER_FROM_TRANSFER_MUTATION = gql`
  mutation RemovePlayerFromTransferList($playerId: ID!) {
    removePlayerFromTransferList(playerId: $playerId) {
      ok
      message
    }
  }
`;

export const UPDATE_TEAM_MUTATION = gql`
  mutation UpdateTeam($name: String, $country: String) {
    updateTeam(name: $name, country: $country) {
      ok
      message
    }
  }
`;

export const BUY_PLAYER_MUTATION = gql`
  mutation BuyPlayer($transferId: ID!) {
    buyPlayer(transferId: $transferId) {
      ok
      message
    }
  }
`;

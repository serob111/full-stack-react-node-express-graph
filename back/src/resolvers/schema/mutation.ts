import { gql } from "graphql-tag";

export const mutationTypeDefs = gql`
  type Mutation {
    register(email: String!, password: String!): AuthPayload!
    login(email: String!, password: String!): AuthPayload!
    updateTeam(name: String, country: String): BaseResponse!
    updatePlayer(
      id: ID!
      firstName: String
      lastName: String
      country: String
    ): BaseResponse!
    listPlayerForTransfer(playerId: ID!, askingPrice: Int!): BaseResponse!
    removePlayerFromTransferList(playerId: ID!): BaseResponse!
    buyPlayer(transferId: ID!): BaseResponse!
  }
`;

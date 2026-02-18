import { gql } from "graphql-tag";

export const responseTypeDefs = gql`
  type AuthPayload {
    ok: Boolean!
    token: String
    userId: ID
    message: String
  }

  type BaseResponse {
    ok: Boolean!
    message: String
  }
`;

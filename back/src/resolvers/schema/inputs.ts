import { gql } from "graphql-tag";

export const inputTypeDefs = gql`
  input MarketFilterInput {
    country: String
    teamName: String
    playerName: String
    minValueWithFee: Int
    maxValueWithFee: Int
  }
`;

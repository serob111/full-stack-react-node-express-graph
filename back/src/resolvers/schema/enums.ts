import { gql } from "graphql-tag";

export const enumTypeDefs = gql`
  enum Position {
    GOALKEEPER
    DEFENDER
    MIDFIELDER
    ATTACKER
  }
`;

import { gql } from "graphql-tag";
import { enumTypeDefs } from "./enums";
import { coreTypeDefs } from "./types";
import { responseTypeDefs } from "./responses";
import { inputTypeDefs } from "./inputs";
import { queryTypeDefs } from "./query";
import { mutationTypeDefs } from "./mutation";

export const typeDefs = gql`
  ${enumTypeDefs}
  ${coreTypeDefs}
  ${responseTypeDefs}
  ${inputTypeDefs}
  ${queryTypeDefs}
  ${mutationTypeDefs}
`;

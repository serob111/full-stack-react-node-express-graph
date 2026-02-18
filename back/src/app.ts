import express from "express";
import cors from "cors";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@apollo/server/express4";
import { typeDefs } from "./resolvers/schema";
import { resolvers } from "./resolvers";
import { getUserFromToken } from "./utils/getUserFromToken";

export async function createApp() {
  const app = express();

  app.use(express.json());
  app.use(cors());


  const server = new ApolloServer({
    typeDefs,
    resolvers,
  });

  await server.start();

  app.use(
    "/fantasy",
    expressMiddleware(server, {
      context: async ({ req }) => {
        const user = await getUserFromToken(req.headers.authorization);
        return { user };
      },
    })
  );

  return app;
}

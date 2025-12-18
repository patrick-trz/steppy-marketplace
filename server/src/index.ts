import express from "express";
import http from "http";
import cors from "cors";
import dotenv from "dotenv";
import { ApolloServer } from "apollo-server-express";

dotenv.config();

const app = express();
app.use(cors());

const httpServer = http.createServer(app);

const server = new ApolloServer({
  typeDefs: `
    type Query {
      _health: String
    }
  `,
  resolvers: {
    Query: {
      _health: () => "Steppy API is running"
    }
  }
});

async function start() {
  await server.start();
  server.applyMiddleware({ app });

  httpServer.listen(4000, () => {
    console.log("🚀 Server ready at http://localhost:4000/graphql");
  });
}

start();

import express from "express";
import http from "http";
import cors from "cors";
import dotenv from "dotenv";
import { ApolloServer } from "apollo-server-express";

import { connectDB } from "./config/db";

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
  // 1️⃣ Алдымен MongoDB
  await connectDB();

  // 2️⃣ Сосын Apollo Server
  await server.start();
  server.applyMiddleware({ app });

  // 3️⃣ Соңында HTTP server
  httpServer.listen(process.env.PORT || 4000, () => {
    console.log(
      `🚀 Server ready at http://localhost:${process.env.PORT || 4000}${server.graphqlPath}`
    );
  });
}

start();

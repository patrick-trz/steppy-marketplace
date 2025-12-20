import express from "express";
import http from "http";
import cors from "cors";
import dotenv from "dotenv";
import { ApolloServer } from "apollo-server-express";

import { connectDB } from "./config/db";
import { typeDefs } from "./graphql/typeDefs";
import { resolvers } from "./graphql/resolvers";
import { authMiddleware } from "./middleware/auth";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const httpServer = http.createServer(app);

const server = new ApolloServer({
  typeDefs,
  resolvers,
  context: ({ req }) => {
    const user = authMiddleware(req);
    return { user };
  }
});

async function start() {
  try {
    // 1️⃣ MongoDB
    await connectDB();

    // 2️⃣ Apollo Server
    await server.start();
    server.applyMiddleware({ app });

    // 3️⃣ HTTP server
    const PORT = process.env.PORT || 4000;
    httpServer.listen(PORT, () => {
      console.log(
        `🚀 Server ready at http://localhost:${PORT}${server.graphqlPath}`
      );
    });
  } catch (error) {
    console.error("❌ Server failed to start", error);
  }
}

start();

require("dotenv").config();

const express = require("express");
const cors = require("cors");

const { ApolloServer } = require("@apollo/server");

const { expressMiddleware } =
  require("@apollo/server/express4");

const connectDB =
  require("./db.connection");

const typeDefs =
  require("./graphql/schema");

const resolvers =
  require("./graphql/resolvers/rootResolvers");

const auth = require("./auth");

async function startServer() {

  const app = express();

  // مهم جدًا
  app.use(express.json());

  app.use(cors());

  await connectDB();

  const server = new ApolloServer({
    typeDefs,
    resolvers,
  });

  await server.start();

  app.use(
    "/graphql",

    expressMiddleware(server, {

      context: async ({ req }) => {

        const user = auth(req);

        return { user };

      },

    })
  );

  app.listen(process.env.PORT, () => {

    console.log(
      `Server running on port ${process.env.PORT}`
    );

  });
}

startServer();
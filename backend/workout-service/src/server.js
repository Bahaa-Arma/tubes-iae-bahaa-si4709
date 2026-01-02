const { ApolloServer } = require('@apollo/server');
const { startStandaloneServer } = require('@apollo/server/standalone');
const { buildSubgraphSchema } = require('@apollo/subgraph');
require('dotenv').config();
const { syncDatabase } = require('./models');
const typeDefs = require('./graphql/typeDefs');
const resolvers = require('./graphql/resolvers');

const PORT = process.env.PORT || 3002;

const startServer = async () => {
  try {
    await syncDatabase();

    const server = new ApolloServer({
      schema: buildSubgraphSchema({ typeDefs, resolvers })
    });

    const { url } = await startStandaloneServer(server, {
      listen: { port: PORT }
    });

    console.log(`Workout Service running at ${url}`);
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
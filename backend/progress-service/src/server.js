const express = require('express');
const { ApolloServer } = require('@apollo/server');
const { expressMiddleware } = require('@apollo/server/express4');
const { buildSubgraphSchema } = require('@apollo/subgraph');
const cors = require('cors');
require('dotenv').config();
const { connectDB } = require('./config/database');
const typeDefs = require('./graphql/typeDefs');
const resolvers = require('./graphql/resolvers');

const app = express();

const startServer = async () => {
  await connectDB();

  const server = new ApolloServer({
    schema: buildSubgraphSchema({ typeDefs, resolvers })
  });

  await server.start();

  app.use(cors());
  app.use(express.json());

  app.use('/graphql', expressMiddleware(server));

  app.get('/health', (req, res) => {
    res.json({ 
      status: 'OK', 
      service: 'progress-service',
      timestamp: new Date().toISOString()
    });
  });

  const PORT = process.env.PORT || 3005;
  app.listen(PORT, () => {
    console.log(`🚀 Progress Service (GraphQL) berjalan di port ${PORT}`);
    console.log(`📊 GraphQL endpoint: http://localhost:${PORT}/graphql`);
  });
};

startServer();

const express = require('express');
const { ApolloServer } = require('@apollo/server');
const { expressMiddleware } = require('@apollo/server/express4');
const { ApolloGateway, IntrospectAndCompose, RemoteGraphQLDataSource } = require('@apollo/gateway');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Custom data source with retry logic
class RetryableRemoteGraphQLDataSource extends RemoteGraphQLDataSource {
  async willSendRequest({ request, context }) {
    if (context.token) {
      request.http.headers.set('authorization', context.token);
    }
  }
}

const startServer = async () => {
  console.log('⏳ Menunggu GraphQL services siap...');
  
  // Simple delay to allow services to start
  await new Promise(resolve => setTimeout(resolve, 10000));

  const gateway = new ApolloGateway({
    supergraphSdl: new IntrospectAndCompose({
      subgraphs: [
        { 
          name: 'workout', 
          url: process.env.WORKOUT_SERVICE_URL || 'http://localhost:3002/graphql'
        },
        { 
          name: 'diet', 
          url: process.env.DIET_SERVICE_URL || 'http://localhost:3003/graphql'
        },
        { 
          name: 'progress', 
          url: process.env.PROGRESS_SERVICE_URL || 'http://localhost:3005/graphql'
        }
      ],
      pollIntervalInMs: 10000,
      subgraphHealthCheck: true
    }),
    buildService({ url }) {
      return new RetryableRemoteGraphQLDataSource({ url });
    }
  });

  const server = new ApolloServer({
    gateway,
    context: async ({ req }) => ({ token: req.headers.authorization })
  });

  await server.start();

  app.use(cors());
  app.use(express.json());

  app.use('/graphql', expressMiddleware(server, {
    context: async ({ req }) => ({ token: req.headers.authorization })
  }));

  app.get('/health', (req, res) => {
    res.json({ 
      status: 'OK', 
      service: 'api-gateway',
      timestamp: new Date().toISOString(),
      subgraphs: [
        { name: 'workout', url: process.env.WORKOUT_SERVICE_URL },
        { name: 'diet', url: process.env.DIET_SERVICE_URL },
        { name: 'progress', url: process.env.PROGRESS_SERVICE_URL }
      ]
    });
  });

  const PORT = process.env.PORT || 4000;
  app.listen(PORT, () => {
    console.log(`🚀 API Gateway berjalan di port ${PORT}`);
    console.log(`📊 GraphQL endpoint: http://localhost:${PORT}/graphql`);
    console.log(`📡 Menghubungkan subgraphs:`);
    console.log(`   - Workout Service: ${process.env.WORKOUT_SERVICE_URL}`);
    console.log(`   - Diet Service: ${process.env.DIET_SERVICE_URL}`);
    console.log(`   - Progress Service: ${process.env.PROGRESS_SERVICE_URL}`);
  });
};

startServer().catch(err => {
  console.error('❌ Gagal start API Gateway:', err.message);
  // Retry after delay
  setTimeout(() => {
    console.log('🔄 Mencoba restart API Gateway...');
    startServer();
  }, 5000);
});

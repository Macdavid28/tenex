import 'dotenv/config';
import express from 'express';
import pinoHttp from 'pino-http';
import cookieParser from 'cookie-parser';
import compression from 'compression';
import helmet from 'helmet';
import * as path from 'path';
import cors, { CorsOptions } from 'cors';
import { connectDatabase } from './database/database';
import { logger } from './config/logger';
const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(pinoHttp());
app.use(cors());
app.use(helmet());
app.use(compression());
app.use('/assets', express.static(path.join(__dirname, 'assets')));

// global auth route
app.get('/api/v1/auth', (req, res) => {
  res.send({ message: 'Welcome to auth!' });
});

// health check
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'auth',
  });
});

// 404 route
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  });
});
const port = Number(process.env.PORT) || 3333;
async function startServer() {
  try {
    // await connectDatabase();
    app.listen(port, () => {
      logger.info(`auth service running at http://localhost:${port}/api`);
    });
  } catch (error) {
    logger.error('Failed to start auth service');
    process.exit(1);
  }
}

startServer();

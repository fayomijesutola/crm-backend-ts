import express from 'express';
import cors from 'cors';
import { env } from './config/env';
import { errorMiddleware } from './shared/middleware/error.middleware';
import { globalLimiter, authLimiter, sensitiveLimiter } from './config/rateLimit';

import authRoutes from './routes/v1/auth.routes';
import organizationRoutes from './routes/v1/organization.routes';
import userRoutes from './routes/v1/user.routes';
import contactRoutes from './routes/v1/contact.routes';
import leadRoutes from './routes/v1/lead.routes';
import pipelineRoutes from './routes/v1/pipeline.routes';
import activityRoutes from './routes/v1/activity.routes';
import reminderRoutes from './routes/v1/reminder.routes';
import dashboardRoutes from './routes/v1/dashboard.routes';

const app = express();

// Configuration CORS sécurisée
const corsOptions = {
  origin: (origin: string | undefined, callback: (err: Error | null, allow?: boolean) => void) => {
    const allowedOrigins = [
      'http://localhost:5173',        // Frontend Vite local
      'http://localhost:3000',        // Frontend React local
      env.corsOrigin,                 // Valeur depuis .env
    ].filter(Boolean);

    // Permettre les requêtes sans origin (Postman, curl) en développement
    if (!origin || allowedOrigins.includes(origin) || env.nodeEnv === 'development') {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
  optionsSuccessStatus: 200,
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// RATE LIMITING
app.use('/api', globalLimiter);                          // Limite globale : 100 requêtes / 3 min
app.use('/api/v1/auth/register', authLimiter);          // 5 tentatives / 5 min
app.use('/api/v1/auth/login', authLimiter);              // 5 tentatives / 5 min
app.use('/api/v1/users/invite', sensitiveLimiter);      // 20 invitations / 15 min

// Health check (pas limité)
app.get('/api/health', (_req, res) => {
  res.json({ success: true, message: 'API is running' });
});

// Routes versionnées
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/organizations', organizationRoutes);
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/contacts', contactRoutes);
app.use('/api/v1/leads', leadRoutes);
app.use('/api/v1/pipeline', pipelineRoutes);
app.use('/api/v1/activities', activityRoutes);
app.use('/api/v1/reminders', reminderRoutes);
app.use('/api/v1/dashboard', dashboardRoutes);

app.use(errorMiddleware);

export default app;
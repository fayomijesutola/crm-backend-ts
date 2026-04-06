import express from 'express';
import cors from 'cors';
import { env } from './config/env';
import { errorMiddleware } from './shared/middleware/error.middleware';

import authRoutes from './modules/auth/auth.routes';
import organizationRoutes from './modules/organizations/organization.routes';
import userRoutes from './modules/users/user.routes';
import contactRoutes from './modules/contacts/contact.routes';
import leadRoutes from './modules/leads/lead.routes';
import pipelineRoutes from './modules/pipeline/pipeline.routes';
import activityRoutes from './modules/activities/activity.routes';
import reminderRoutes from './modules/reminders/reminder.routes';
import dashboardRoutes from './modules/dashboard/dashboard.routes';


const app = express();

app.use(cors({ origin: env.corsOrigin, credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ success: true, message: 'API is running' });
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/organizations', organizationRoutes);
app.use('/api/users', userRoutes);
app.use('/api/contacts', contactRoutes);
app.use('/api/leads', leadRoutes);
app.use('/api/pipeline', pipelineRoutes);
app.use('/api/activities', activityRoutes);
app.use('/api/reminders', reminderRoutes);
app.use('/api/dashboard', dashboardRoutes);

app.use(errorMiddleware);

export default app;
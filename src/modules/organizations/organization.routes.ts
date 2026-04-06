import { Router } from 'express';
import { createOrganization, getOrganization, updateOrganization, updatePipelineStages } from './organization.controller';
import { authMiddleware } from '../../shared/middleware/auth.middleware';
import { tenantMiddleware } from '../../shared/middleware/tenant.middleware';
import { roleMiddleware } from '../../shared/middleware/roles.middleware';

const router = Router();

// Auth obligatoire pour toutes les routes
router.use(authMiddleware);

// 🔓 La création d'organisation ne nécessite PAS encore tenantMiddleware
router.post('/', createOrganization);

// 🔒 Toutes les autres routes nécessitent tenantMiddleware (donc organizationId existant)
router.get('/', tenantMiddleware, getOrganization);
router.put('/', tenantMiddleware, roleMiddleware(['org_admin']), updateOrganization);
router.put('/pipeline', tenantMiddleware, roleMiddleware(['org_admin']), updatePipelineStages);

export default router;
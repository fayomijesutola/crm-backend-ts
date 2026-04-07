import { Router } from 'express';
import { createOrganization, getOrganization, updateOrganization, updatePipelineStages } from '../../modules/organizations/organization.controller';
import { authMiddleware } from '../../shared/middleware/auth.middleware';
import { tenantMiddleware } from '../../shared/middleware/tenant.middleware';
import { roleMiddleware } from '../../shared/middleware/roles.middleware';
import { validate } from '../../shared/middleware/validation.middleware';
import { createOrganizationValidation, updatePipelineStagesValidation } from '../../shared/validations';

const router = Router();

// Authentification requise pour toutes les routes
router.use(authMiddleware);

// CRÉATION : pas de tenantMiddleware (l'utilisateur n'a pas encore d'organisation)
router.post('/', createOrganizationValidation, validate, createOrganization);

// TOUTES LES AUTRES ROUTES : tenantMiddleware requis
router.get('/', tenantMiddleware, getOrganization);
router.put('/', tenantMiddleware, roleMiddleware(['org_admin']), updateOrganization);
router.put('/pipeline', tenantMiddleware, roleMiddleware(['org_admin']), updatePipelineStagesValidation, validate, updatePipelineStages);

export default router;
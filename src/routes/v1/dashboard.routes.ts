import { Router } from 'express';
import { createOrganization, getOrganization, updateOrganization, updatePipelineStages } from '../../modules/organizations/organization.controller';
import { authMiddleware } from '../../shared/middleware/auth.middleware';
import { tenantMiddleware } from '../../shared/middleware/tenant.middleware';
import { roleMiddleware } from '../../shared/middleware/roles.middleware';
import { validate } from '../../shared/middleware/validation.middleware';
import { createOrganizationValidation, updatePipelineStagesValidation } from '../../shared/validations';

const router = Router();

router.use(authMiddleware);
router.use(tenantMiddleware);

router.post('/', createOrganizationValidation, validate, createOrganization);
router.get('/', getOrganization);
router.put('/', roleMiddleware(['org_admin']), updateOrganization);
router.put('/pipeline', roleMiddleware(['org_admin']), updatePipelineStagesValidation, validate, updatePipelineStages);

export default router;
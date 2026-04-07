import { Router } from 'express';
import { getStages, updateStages } from '../../modules/pipeline/pipeline.controller';
import { authMiddleware } from '../../shared/middleware/auth.middleware';
import { tenantMiddleware } from '../../shared/middleware/tenant.middleware';
import { roleMiddleware } from '../../shared/middleware/roles.middleware';
import { validate } from '../../shared/middleware/validation.middleware';
import { updatePipelineStagesValidation } from '../../shared/validations';

const router = Router();

router.use(authMiddleware);
router.use(tenantMiddleware);

router.get('/', getStages);
router.put('/', roleMiddleware(['org_admin']), updatePipelineStagesValidation, validate, updateStages);

export default router;
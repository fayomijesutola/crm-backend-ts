import { Router } from 'express';
import { getStages, updateStages } from './pipeline.controller';
import { authMiddleware } from '../../shared/middleware/auth.middleware';
import { tenantMiddleware } from '../../shared/middleware/tenant.middleware';
import { roleMiddleware } from '../../shared/middleware/roles.middleware';

const router = Router();

router.use(authMiddleware);
router.use(tenantMiddleware);

router.get('/', getStages);
router.put('/', roleMiddleware(['org_admin']), updateStages);

export default router;
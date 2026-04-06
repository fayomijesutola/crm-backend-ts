import { Router } from 'express';
import { getUsers } from './user.controller';
import { authMiddleware } from '../../shared/middleware/auth.middleware';
import { tenantMiddleware } from '../../shared/middleware/tenant.middleware';
import { roleMiddleware } from '../../shared/middleware/roles.middleware';

const router = Router();

router.use(authMiddleware);
router.use(tenantMiddleware);
router.use(roleMiddleware(['org_admin']));

router.get('/', getUsers);

export default router;
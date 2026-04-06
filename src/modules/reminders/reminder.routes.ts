import { Router } from 'express';
import { getReminders, createReminder, completeReminder, deleteReminder } from './reminder.controller';
import { authMiddleware } from '../../shared/middleware/auth.middleware';
import { tenantMiddleware } from '../../shared/middleware/tenant.middleware';
import { roleMiddleware } from '../../shared/middleware/roles.middleware';

const router = Router();

router.use(authMiddleware);
router.use(tenantMiddleware);

router.get('/', getReminders);
router.post('/', roleMiddleware(['org_admin', 'standard_user']), createReminder);
router.put('/:id/complete', roleMiddleware(['org_admin', 'standard_user']), completeReminder);
router.delete('/:id', roleMiddleware(['org_admin', 'standard_user']), deleteReminder);

export default router;
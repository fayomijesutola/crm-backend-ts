import { Router } from 'express';
import { getReminders, createReminder, completeReminder, deleteReminder } from '../../modules/reminders/reminder.controller';
import { authMiddleware } from '../../shared/middleware/auth.middleware';
import { tenantMiddleware } from '../../shared/middleware/tenant.middleware';
import { roleMiddleware } from '../../shared/middleware/roles.middleware';
import { validate } from '../../shared/middleware/validation.middleware';
import { createReminderValidation, updateReminderValidation } from '../../shared/validations';

const router = Router();

router.use(authMiddleware);
router.use(tenantMiddleware);

router.get('/', getReminders);
router.post('/', roleMiddleware(['org_admin', 'standard_user']), createReminderValidation, validate, createReminder);
router.put('/:id/complete', roleMiddleware(['org_admin', 'standard_user']), updateReminderValidation, validate, completeReminder);
router.delete('/:id', roleMiddleware(['org_admin', 'standard_user']), deleteReminder);

export default router;
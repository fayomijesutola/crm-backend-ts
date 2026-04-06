import { Router } from 'express';
import { getActivitiesByContact, getActivitiesByLead, createActivity, deleteActivity } from './activity.controller';
import { authMiddleware } from '../../shared/middleware/auth.middleware';
import { tenantMiddleware } from '../../shared/middleware/tenant.middleware';
import { roleMiddleware } from '../../shared/middleware/roles.middleware';

const router = Router();

router.use(authMiddleware);
router.use(tenantMiddleware);

router.get('/contact/:contactId', getActivitiesByContact);
router.get('/lead/:leadId', getActivitiesByLead);
router.post('/', roleMiddleware(['org_admin', 'standard_user']), createActivity);
router.delete('/:id', roleMiddleware(['org_admin', 'standard_user']), deleteActivity);

export default router;
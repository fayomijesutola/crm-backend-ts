import { Router } from 'express';
import { getActivitiesByContact, getActivitiesByLead, createActivity, deleteActivity, getRecentActivities } from '../../modules/activities/activity.controller';
import { authMiddleware } from '../../shared/middleware/auth.middleware';
import { tenantMiddleware } from '../../shared/middleware/tenant.middleware';
import { roleMiddleware } from '../../shared/middleware/roles.middleware';
import { validate } from '../../shared/middleware/validation.middleware';
import { createActivityValidation } from '../../shared/validations';

const router = Router();

router.use(authMiddleware);
router.use(tenantMiddleware);

router.get('/recent', getRecentActivities);
router.get('/contact/:contactId', getActivitiesByContact);
router.get('/lead/:leadId', getActivitiesByLead);
router.post('/', roleMiddleware(['org_admin', 'standard_user']), createActivityValidation, validate, createActivity);
router.delete('/:id', roleMiddleware(['org_admin', 'standard_user']), deleteActivity);

export default router;
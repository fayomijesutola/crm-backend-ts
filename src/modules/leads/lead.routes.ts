import { Router } from 'express';
import {
  getLeads,
  getLeadById,
  createLead,
  updateLead,
  updateLeadStage,
  archiveLead,
  restoreLead,
} from './lead.controller';
import { authMiddleware } from '../../shared/middleware/auth.middleware';
import { tenantMiddleware } from '../../shared/middleware/tenant.middleware';
import { roleMiddleware } from '../../shared/middleware/roles.middleware';

const router = Router();

router.use(authMiddleware);
router.use(tenantMiddleware);

router.get('/', getLeads);
router.get('/:id', getLeadById);
router.post('/', roleMiddleware(['org_admin', 'standard_user']), createLead);
router.put('/:id', roleMiddleware(['org_admin', 'standard_user']), updateLead);
router.put('/:id/stage', roleMiddleware(['org_admin', 'standard_user']), updateLeadStage);
router.delete('/:id', roleMiddleware(['org_admin', 'standard_user']), archiveLead);
router.post('/:id/restore', roleMiddleware(['org_admin']), restoreLead);

export default router;
import { Router } from 'express';
import { getLeads, getLeadById, createLead, updateLead, updateLeadStage, archiveLead, restoreLead, exportLeadsCSV, importLeadsCSV } from '../../modules/leads/lead.controller';
import { authMiddleware } from '../../shared/middleware/auth.middleware';
import { tenantMiddleware } from '../../shared/middleware/tenant.middleware';
import { roleMiddleware } from '../../shared/middleware/roles.middleware';
import { validate } from '../../shared/middleware/validation.middleware';
import { createLeadValidation, updateLeadValidation, updateLeadStageValidation } from '../../shared/validations';

const router = Router();

router.use(authMiddleware);
router.use(tenantMiddleware);

router.get('/', getLeads);
router.get('/:id', getLeadById);
router.post('/', roleMiddleware(['org_admin', 'standard_user']), createLeadValidation, validate, createLead);
router.put('/:id', roleMiddleware(['org_admin', 'standard_user']), updateLeadValidation, validate, updateLead);
router.put('/:id/stage', roleMiddleware(['org_admin', 'standard_user']), updateLeadStageValidation, validate, updateLeadStage);
router.delete('/:id', roleMiddleware(['org_admin', 'standard_user']), archiveLead);
router.post('/:id/restore', roleMiddleware(['org_admin']), restoreLead);
router.get('/export/csv', exportLeadsCSV);
router.post('/import/csv', importLeadsCSV);

export default router;
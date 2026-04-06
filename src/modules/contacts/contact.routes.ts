import { Router } from 'express';
import { getContacts, getContactById, createContact, updateContact, archiveContact, restoreContact } from './contact.controller';
import { authMiddleware } from '../../shared/middleware/auth.middleware';
import { tenantMiddleware } from '../../shared/middleware/tenant.middleware';
import { roleMiddleware } from '../../shared/middleware/roles.middleware';

const router = Router();

router.use(authMiddleware);
router.use(tenantMiddleware);

router.get('/', getContacts);
router.get('/:id', getContactById);
router.post('/', roleMiddleware(['org_admin', 'standard_user']), createContact);
router.put('/:id', roleMiddleware(['org_admin', 'standard_user']), updateContact);
router.delete('/:id', roleMiddleware(['org_admin', 'standard_user']), archiveContact);
router.post('/:id/restore', roleMiddleware(['org_admin']), restoreContact);

export default router;
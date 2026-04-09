import { Router } from 'express';
import { getContacts, getContactById, createContact, updateContact, archiveContact, restoreContact, exportContactsCSV, importContactsCSV } from '../../modules/contacts/contact.controller';
import { authMiddleware } from '../../shared/middleware/auth.middleware';
import { tenantMiddleware } from '../../shared/middleware/tenant.middleware';
import { roleMiddleware } from '../../shared/middleware/roles.middleware';
import { validate } from '../../shared/middleware/validation.middleware';
import { createContactValidation, updateContactValidation } from '../../shared/validations';

const router = Router();

router.use(authMiddleware);
router.use(tenantMiddleware);

router.get('/', getContacts);
router.get('/:id', getContactById);
router.post(
  '/', 
  roleMiddleware(['org_admin', 'standard_user']), 
  createContactValidation, 
  validate,  // ← AJOUTE CETTE LIGNE
  createContact
);
router.put(
  '/:id', 
  roleMiddleware(['org_admin', 'standard_user']), 
  updateContactValidation,  // ← AJOUTE LA VALIDATION POUR UPDATE
  validate,                 // ← AJOUTE CETTE LIGNE
  updateContact
);
router.delete('/:id', roleMiddleware(['org_admin', 'standard_user']), archiveContact);
router.post('/:id/restore', roleMiddleware(['org_admin']), restoreContact);
router.get('/export/csv', exportContactsCSV);
router.post('/import/csv', importContactsCSV);

export default router;
import { Router } from 'express';
import { getUsers, inviteUser, updateRole, deactivateUser, reactivateUser } from '../../modules/users/user.controller';
import { authMiddleware } from '../../shared/middleware/auth.middleware';
import { tenantMiddleware } from '../../shared/middleware/tenant.middleware';
import { roleMiddleware } from '../../shared/middleware/roles.middleware';
import { validate } from '../../shared/middleware/validation.middleware';
import { inviteUserValidation, updateUserRoleValidation } from '../../shared/validations';

const router = Router();

router.use(authMiddleware);
router.use(tenantMiddleware);
router.use(roleMiddleware(['org_admin']));

router.get('/', getUsers);
router.post('/invite', inviteUserValidation, validate, inviteUser);
router.put('/:id/role', updateUserRoleValidation, validate, updateRole);
router.put('/:id/deactivate', deactivateUser);
router.put('/:id/reactivate', reactivateUser);

export default router;
import { body } from 'express-validator';

// ==================== AUTH ====================
export const registerValidation = [
  body('name')
    .notEmpty().withMessage('Le nom est requis')
    .isString().withMessage('Le nom doit être une chaîne de caractères')
    .trim()
    .escape(),
  body('email')
    .isEmail().withMessage('Email invalide')
    .normalizeEmail(),
  body('password')
    .isLength({ min: 6 }).withMessage('Le mot de passe doit contenir au moins 6 caractères')
];

export const loginValidation = [
  body('email')
    .isEmail().withMessage('Email invalide')
    .normalizeEmail(),
  body('password')
    .notEmpty().withMessage('Le mot de passe est requis')
];

// ==================== ORGANIZATIONS ====================
export const createOrganizationValidation = [
  body('name')
    .notEmpty().withMessage('Le nom de l\'organisation est requis')
    .isString()
    .trim()
    .escape(),
  body('sector')
    .optional()
    .isString()
    .trim()
    .escape(),
  body('country')
    .optional()
    .isString()
    .trim()
    .escape()
];

export const updatePipelineStagesValidation = [
  body('stages')
    .isArray().withMessage('Les stages doivent être un tableau')
    .notEmpty().withMessage('Au moins un stage est requis')
];

// ==================== CONTACTS ====================
export const createContactValidation = [
  body('firstName')
    .notEmpty().withMessage('Le prénom est requis')
    .isString()
    .trim()
    .escape(),
  body('lastName')
    .notEmpty().withMessage('Le nom est requis')
    .isString()
    .trim()
    .escape(),
  body('email')
    .optional()
    .isEmail().withMessage('Email invalide')
    .normalizeEmail(),
  body('phone')
    .optional()
    .isMobilePhone('any').withMessage('Numéro de téléphone invalide')
    .trim(),
  body('status')
    .optional()
    .isIn(['active', 'archived']).withMessage('Le statut doit être "active" ou "archived"'),
  // Règle métier : au moins email ou phone
  body().custom((value) => {
    if (!value.email && !value.phone) {
      throw new Error('Un contact doit avoir au moins un email ou un téléphone');
    }
    return true;
  })
];

export const updateContactValidation = [
  body('firstName')
    .optional()
    .isString()
    .trim()
    .escape(),
  body('lastName')
    .optional()
    .isString()
    .trim()
    .escape(),
  body('email')
    .optional()
    .isEmail().withMessage('Email invalide')
    .normalizeEmail(),
  body('phone')
    .optional()
    .isMobilePhone('any').withMessage('Numéro de téléphone invalide')
    .trim(),
  body('status')
    .optional()
    .isIn(['active', 'archived']).withMessage('Le statut doit être "active" ou "archived"')
];

// ==================== LEADS ====================
export const createLeadValidation = [
  body('title')
    .notEmpty().withMessage('Le titre est requis')
    .isString()
    .trim()
    .escape(),
  body('contactId')
    .notEmpty().withMessage('L\'ID du contact est requis')
    .isMongoId().withMessage('ID de contact invalide'),
  body('ownerId')
    .optional()
    .isMongoId().withMessage('ID du propriétaire invalide'),
  body('stage')
    .optional()
    .isString(),
  body('expectedValue')
    .optional()
    .isNumeric().withMessage('La valeur attendue doit être un nombre'),
  body('dueDate')
    .optional()
    .isISO8601().withMessage('Format de date invalide (YYYY-MM-DD)'),
  body('notes')
    .optional()
    .isString()
    .trim()
    .escape(),
  body('status')
    .optional()
    .isIn(['active', 'archived']).withMessage('Le statut doit être "active" ou "archived"')
];

export const updateLeadValidation = [
  body('title')
    .optional()
    .isString()
    .trim()
    .escape(),
  body('contactId')
    .optional()
    .isMongoId().withMessage('ID de contact invalide'),
  body('stage')
    .optional()
    .isString(),
  body('expectedValue')
    .optional()
    .isNumeric(),
  body('dueDate')
    .optional()
    .isISO8601(),
  body('notes')
    .optional()
    .isString()
    .trim()
    .escape(),
  body('status')
    .optional()
    .isIn(['active', 'archived'])
];

export const updateLeadStageValidation = [
  body('stage')
    .notEmpty().withMessage('Le stage est requis')
    .isString().withMessage('Le stage doit être une chaîne de caractères')
];

// ==================== ACTIVITIES ====================
export const createActivityValidation = [
  body('type')
    .isIn(['note', 'call', 'meeting', 'email']).withMessage('Type d\'activité invalide'),
  body('body')
    .notEmpty().withMessage('Le contenu de l\'activité est requis')
    .isString()
    .trim()
    .escape(),
  body('contactId')
    .optional()
    .isMongoId().withMessage('ID de contact invalide'),
  body('leadId')
    .optional()
    .isMongoId().withMessage('ID de lead invalide'),
  // Règle métier : lié à un contact OU un lead
  body().custom((value) => {
    if (!value.contactId && !value.leadId) {
      throw new Error('Une activité doit être liée à un contact ou à un lead');
    }
    return true;
  })
];

// ==================== REMINDERS ====================
export const createReminderValidation = [
  body('title')
    .notEmpty().withMessage('Le titre du rappel est requis')
    .isString()
    .trim()
    .escape(),
  body('assigneeId')
    .notEmpty().withMessage('L\'ID de l\'assigné est requis')
    .isMongoId().withMessage('ID utilisateur invalide'),
  body('dueDate')
    .isISO8601().withMessage('Date d\'échéance invalide (format YYYY-MM-DD)'),
  body('status')
    .optional()
    .isIn(['open', 'completed']).withMessage('Le statut doit être "open" ou "completed"'),
  body('relatedTo')
    .isIn(['contact', 'lead']).withMessage('"relatedTo" doit être "contact" ou "lead"'),
  body('relatedId')
    .notEmpty().withMessage('L\'ID de l\'entité liée est requis')
    .isMongoId().withMessage('ID invalide')
];

export const updateReminderValidation = [
  body('title')
    .optional()
    .isString()
    .trim()
    .escape(),
  body('assigneeId')
    .optional()
    .isMongoId(),
  body('dueDate')
    .optional()
    .isISO8601(),
  body('status')
    .optional()
    .isIn(['open', 'completed'])
];

// ==================== USERS (Admin only) ====================
export const inviteUserValidation = [
  body('email')
    .isEmail().withMessage('Email invalide')
    .normalizeEmail(),
  body('name')
    .notEmpty().withMessage('Le nom est requis')
    .isString()
    .trim()
    .escape(),
  body('role')
    .isIn(['org_admin', 'standard_user', 'read_only']).withMessage('Rôle invalide')
];

export const updateUserRoleValidation = [
  body('role')
    .isIn(['org_admin', 'standard_user', 'read_only']).withMessage('Rôle invalide')
];
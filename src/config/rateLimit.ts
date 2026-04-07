import rateLimit from 'express-rate-limit';

// Limite générale pour toutes les routes (sauf auth)
export const globalLimiter = rateLimit({
  windowMs: 3 * 60 * 1000, // 3 minutes
  max: 100, // maximum 100 requêtes par IP
  message: 'Trop de requêtes, veuillez réessayer plus tard',
  standardHeaders: true,
  legacyHeaders: false,
});

// Limite stricte pour l’authentification (login, register)
export const authLimiter = rateLimit({
  windowMs: 5 * 60 * 1000, // 5 minutes
  max: 5, // 5 tentatives max
  skipSuccessfulRequests: true, // Ne compte pas les succès
  message: 'Trop de tentatives de connexion, veuillez réessayer dans 5 minutes',
});

// Limite pour les routes sensibles (invitation, création)
export const sensitiveLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 min
  max: 20,
  message: 'Trop de requêtes sur cette action, veuillez réessayer plus tard',
});
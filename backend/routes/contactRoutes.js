import { Router } from 'express';
import { submitContactEnquiry } from '../controllers/contactController.js';
import { createRateLimiter } from '../middleware/rateLimiter.js';
import { validateContact } from '../middleware/validateContact.js';

const router = Router();
const contactLimiter = createRateLimiter({ windowMs: 60_000, maxRequests: 15 });

router.post('/', contactLimiter, validateContact, submitContactEnquiry);

export default router;

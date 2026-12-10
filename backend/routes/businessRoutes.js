import { Router } from 'express';
import { getBusinessInfo } from '../controllers/businessController.js';

const router = Router();
router.get('/', getBusinessInfo);

export default router;

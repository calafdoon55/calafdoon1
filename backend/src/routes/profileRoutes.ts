import { Router } from 'express';
import { ProfileController } from '../controllers/profileController.js';

const router = Router();

router.get('/', ProfileController.getProfiles);

export default router;


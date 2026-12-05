import express from 'express';
import { getPublicSettings, updateSettingsAdmin } from '../controllers/settingsController.js';
import { protectAdmin } from '../middleware/auth.js';

const router = express.Router();

router.get('/settings', getPublicSettings);
router.put('/admin/settings', protectAdmin, updateSettingsAdmin);

export default router;

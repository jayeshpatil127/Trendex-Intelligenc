import express from 'express';
import { adminLogin, getAdminMe, changeAdminPassword } from '../controllers/authController.js';
import { protectAdmin } from '../middleware/auth.js';

const router = express.Router();

router.post('/login', adminLogin);
router.get('/me', protectAdmin, getAdminMe);
router.put('/change-password', protectAdmin, changeAdminPassword);

export default router;

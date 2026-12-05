import express from 'express';
import {
  getPublicServices,
  getAllServicesAdmin,
  createService,
  updateService,
  deleteService,
} from '../controllers/serviceController.js';
import { protectAdmin } from '../middleware/auth.js';

const router = express.Router();

// Public route
router.get('/services', getPublicServices);

// Admin routes
router.get('/admin/services', protectAdmin, getAllServicesAdmin);
router.post('/admin/services', protectAdmin, createService);
router.put('/admin/services/:id', protectAdmin, updateService);
router.delete('/admin/services/:id', protectAdmin, deleteService);

export default router;

import express from 'express';
import {
  createLead,
  getAdminLeads,
  getLeadStats,
  getLeadById,
  updateLead,
  deleteLead,
  exportLeadsCSV,
} from '../controllers/leadController.js';
import { protectAdmin } from '../middleware/auth.js';

const router = express.Router();

// Public lead submission
router.post('/leads', createLead);

// Admin protected endpoints
router.get('/admin/leads', protectAdmin, getAdminLeads);
router.get('/admin/leads/stats', protectAdmin, getLeadStats);
router.get('/admin/leads/export', protectAdmin, exportLeadsCSV);
router.get('/admin/leads/:id', protectAdmin, getLeadById);
router.patch('/admin/leads/:id', protectAdmin, updateLead);
router.delete('/admin/leads/:id', protectAdmin, deleteLead);

export default router;

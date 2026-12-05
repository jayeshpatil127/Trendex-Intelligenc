import express from 'express';
import {
  getPublicMarketNews,
  getAllMarketNewsAdmin,
  createMarketNews,
  updateMarketNews,
  deleteMarketNews,
} from '../controllers/marketNewsController.js';
import { protectAdmin } from '../middleware/auth.js';

const router = express.Router();

// Public route
router.get('/market-news', getPublicMarketNews);

// Admin routes
router.get('/admin/market-news', protectAdmin, getAllMarketNewsAdmin);
router.post('/admin/market-news', protectAdmin, createMarketNews);
router.put('/admin/market-news/:id', protectAdmin, updateMarketNews);
router.delete('/admin/market-news/:id', protectAdmin, deleteMarketNews);

export default router;

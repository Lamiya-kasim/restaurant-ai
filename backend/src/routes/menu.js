const express = require('express');
const router = express.Router();
const {
  getMenuItems,
  getMenuItemById,
  getRecommendations,
  createMenuItem,
} = require('../controllers/menuController');

// Public routes
router.get('/', getMenuItems);                    // GET /api/menu
router.get('/recommendations', getRecommendations); // GET /api/menu/recommendations
router.get('/:id', getMenuItemById);              // GET /api/menu/:id

// Admin route (you can add auth middleware later)
router.post('/', createMenuItem);                 // POST /api/menu

module.exports = router;
// CORRECT - import the shared prisma instance
const prisma = require('../prismaClient');
// GET all menu items (optionally filter by category)
const getMenuItems = async (req, res) => {
  try {
    const { category } = req.query;
    const where = category ? { category } : {};

    const items = await prisma.menuItem.findMany({
      where,
      orderBy: { category: 'asc' },
    });

    res.json({ success: true, data: items });
  } catch (error) {
    console.error('getMenuItems error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch menu items' });
  }
};

// GET single menu item by ID
const getMenuItemById = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await prisma.menuItem.findUnique({ where: { id: parseInt(id) } });

    if (!item) return res.status(404).json({ success: false, message: 'Item not found' });

    res.json({ success: true, data: item });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch item' });
  }
};

// GET AI recommendations — returns items tagged as popular or chef's picks
const getRecommendations = async (req, res) => {
  try {
    const recommended = await prisma.menuItem.findMany({
      where: { isRecommended: true },
      take: 4,
      orderBy: { price: 'asc' },
    });

    res.json({ success: true, data: recommended });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch recommendations' });
  }
};

// POST create menu item (admin use)
const createMenuItem = async (req, res) => {
  try {
    const { name, description, price, category, imageUrl, isRecommended } = req.body;

    const item = await prisma.menuItem.create({
      data: {
        name,
        description,
        price: parseFloat(price),
        category,
        imageUrl: imageUrl || null,
        isRecommended: isRecommended || false,
      },
    });

    res.status(201).json({ success: true, data: item });
  } catch (error) {
    console.error('createMenuItem error:', error);
    res.status(500).json({ success: false, message: 'Failed to create menu item' });
  }
};

module.exports = { getMenuItems, getMenuItemById, getRecommendations, createMenuItem };
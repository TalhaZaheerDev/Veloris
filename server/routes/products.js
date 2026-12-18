const router = require('express').Router();
const { Op } = require('sequelize');
const { Product, Category } = require('../models');

// GET /api/products/categories
router.get('/categories', async (req, res) => {
  try {
    const categories = await Category.findAll({ order: [['name', 'ASC']] });
    res.json(categories);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// GET /api/products?search=&category=&page=1&limit=5&sortBy=name&order=asc
router.get('/', async (req, res) => {
  try {
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 5, 1), 100);
    const { search, category } = req.query;

    const allowedSort = ['id', 'name', 'price', 'stock'];
    const sortBy = allowedSort.includes(req.query.sortBy) ? req.query.sortBy : 'id';
    const order = req.query.order === 'desc' ? 'DESC' : 'ASC';

    const where = {};
    if (search) where.name = { [Op.iLike]: `%${search}%` };
    if (category && /^\d+$/.test(String(category))) {
      where.categoryId = Number(category);
    }

    const { count, rows } = await Product.findAndCountAll({
      where,
      include: [{ model: Category, attributes: ['id', 'name'] }],
      order: [[sortBy, order]],
      limit,
      offset: (page - 1) * limit,
    });

    res.json({
      data: rows,
      total: count,
      page,
      pageCount: Math.ceil(count / limit),
    });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

module.exports = router;

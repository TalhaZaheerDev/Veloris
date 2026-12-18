const router = require('express').Router();
const auth = require('../middleware/auth');
const { CartItem, Product } = require('../models');

router.use(auth);

const loadCart = (userId) =>
  CartItem.findAll({
    where: { userId },
    include: [{ model: Product, attributes: ['id', 'name', 'price', 'stock'] }],
    order: [['id', 'ASC']],
  });

// GET /api/cart
router.get('/', async (req, res) => {
  try {
    res.json(await loadCart(req.userId));
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// POST /api/cart  { productId, quantity }  -> add (or increase) an item
router.post('/', async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;
    const qty = Math.max(parseInt(quantity, 10) || 1, 1);
    const product = await Product.findByPk(productId);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    const [item, created] = await CartItem.findOrCreate({
      where: { userId: req.userId, productId },
      defaults: { quantity: qty },
    });
    if (!created) await item.update({ quantity: item.quantity + qty });
    res.status(201).json(await loadCart(req.userId));
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// PUT /api/cart/:productId  { quantity } -> set quantity
router.put('/:productId', async (req, res) => {
  try {
    const quantity = Number(req.body.quantity);
    if (Number.isNaN(quantity)) {
      return res.status(400).json({ message: 'Quantity must be a valid number' });
    }
    const item = await CartItem.findOne({
      where: { userId: req.userId, productId: req.params.productId },
    });
    if (!item) return res.status(404).json({ message: 'Item not in cart' });
    if (quantity < 1) await item.destroy();
    else await item.update({ quantity: Math.floor(quantity) });
    res.json(await loadCart(req.userId));
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// DELETE /api/cart/:productId -> remove item
router.delete('/:productId', async (req, res) => {
  try {
    await CartItem.destroy({ where: { userId: req.userId, productId: req.params.productId } });
    res.json(await loadCart(req.userId));
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// DELETE /api/cart -> clear
router.delete('/', async (req, res) => {
  try {
    await CartItem.destroy({ where: { userId: req.userId } });
    res.json([]);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

module.exports = router;

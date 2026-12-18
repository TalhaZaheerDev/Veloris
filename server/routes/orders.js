const router = require('express').Router();
const auth = require('../middleware/auth');
const { sequelize, CartItem, Product, Order, OrderItem } = require('../models');

router.use(auth);

// POST /api/orders/checkout  { cardNumber }  -> mock payment, creates order from cart
router.post('/checkout', async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const { cardNumber = '' } = req.body;
    const digits = String(cardNumber).replace(/\s+/g, '');
    // Mock payment: any 16-digit card passes, a card ending in 0000 is "declined"
    if (!/^\d{16}$/.test(digits) || digits.endsWith('0000')) {
      await t.rollback();
      return res.status(402).json({ message: 'Payment declined (mock). Use any 16-digit card.' });
    }

    const items = await CartItem.findAll({
      where: { userId: req.userId },
      include: [Product],
      transaction: t,
    });
    if (!items.length) {
      await t.rollback();
      return res.status(400).json({ message: 'Cart is empty' });
    }

    const total = items.reduce((s, i) => s + Number(i.Product.price) * i.quantity, 0);
    const order = await Order.create(
      { userId: req.userId, total, status: 'PAID', paymentRef: 'MOCK-' + Date.now() },
      { transaction: t }
    );
    await OrderItem.bulkCreate(
      items.map((i) => ({
        orderId: order.id,
        name: i.Product.name,
        price: i.Product.price,
        quantity: i.quantity,
      })),
      { transaction: t }
    );
    await CartItem.destroy({ where: { userId: req.userId }, transaction: t });
    await t.commit();

    const full = await Order.findByPk(order.id, { include: [OrderItem] });
    res.status(201).json(full);
  } catch (e) {
    await t.rollback();
    res.status(500).json({ message: e.message });
  }
});

// GET /api/orders
router.get('/', async (req, res) => {
  try {
    const orders = await Order.findAll({
      where: { userId: req.userId },
      include: [OrderItem],
      order: [['createdAt', 'DESC']],
    });
    res.json(orders);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

module.exports = router;

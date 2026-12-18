const bcrypt = require('bcryptjs');
const { sequelize, User, Category, Product } = require('./models');

const data = {
  Electronics: [
    ['Wireless Headphones', 'Over-ear Bluetooth headphones', 79.99, 25],
    ['Smart Watch', 'Fitness tracking smart watch', 129.5, 15],
    ['Power Bank 20000mAh', 'Fast charging power bank', 34.0, 40],
    ['Bluetooth Speaker', 'Portable waterproof speaker', 49.99, 30],
    ['Mechanical Keyboard', 'RGB mechanical keyboard', 89.0, 20],
  ],
  Clothing: [
    ['Cotton T-Shirt', 'Soft 100% cotton tee', 14.99, 100],
    ['Denim Jacket', 'Classic blue denim jacket', 59.0, 35],
    ['Running Shoes', 'Lightweight running shoes', 69.99, 50],
    ['Hoodie', 'Warm fleece hoodie', 39.5, 60],
    ['Baseball Cap', 'Adjustable cotton cap', 12.0, 80],
  ],
  'Home & Kitchen': [
    ['Coffee Maker', '12-cup drip coffee maker', 45.0, 22],
    ['Non-stick Pan Set', '3-piece frying pan set', 54.99, 18],
    ['Table Lamp', 'LED desk lamp', 24.5, 45],
    ['Electric Kettle', '1.7L stainless steel kettle', 29.99, 33],
    ['Blender', 'High-speed countertop blender', 64.0, 12],
  ],
  Books: [
    ['JavaScript: The Good Parts', 'Programming classic', 22.0, 40],
    ['Clean Code', 'A handbook of agile craftsmanship', 35.0, 30],
    ['Eloquent JavaScript', 'A modern introduction', 28.0, 25],
    ['Database System Concepts', 'Silberschatz textbook', 55.0, 10],
  ],
};

(async () => {
  await sequelize.sync({ force: true });
  for (const [catName, products] of Object.entries(data)) {
    const cat = await Category.create({ name: catName });
    for (const [name, description, price, stock] of products) {
      await Product.create({ name, description, price, stock, categoryId: cat.id });
    }
  }
  await User.create({
    name: 'Demo User',
    email: 'demo@shop.com',
    password: await bcrypt.hash('demo123', 10),
  });
  console.log('Seeded: 4 categories, 19 products, user demo@shop.com / demo123');
  process.exit(0);
})();

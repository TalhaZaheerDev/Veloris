import { Link } from 'react-router-dom';
import StaticProductTable from '../components/StaticProductTable';
import { CategoryIcon, getCategoryMediaClass } from '../components/CategoryVisual';

const featuredProducts = [
  {
    id: 1,
    name: 'Wireless Headphones',
    category: 'Electronics',
    description: 'Over-ear Bluetooth headphones with long battery life.',
    price: 79.99,
    stock: 25,
  },
  {
    id: 2,
    name: 'Cotton T-Shirt',
    category: 'Clothing',
    description: 'Soft 100% cotton everyday t-shirt.',
    price: 14.99,
    stock: 100,
  },
  {
    id: 3,
    name: 'Coffee Maker',
    category: 'Home & Kitchen',
    description: '12-cup drip coffee maker for home or office.',
    price: 45.0,
    stock: 22,
  },
  {
    id: 4,
    name: 'Clean Code',
    category: 'Books',
    description: 'A handbook of agile software craftsmanship.',
    price: 35.0,
    stock: 30,
  },
];

export default function Home() {
  return (
    <div>
      <section className="hero">
        <h1>Welcome to Veloris Store</h1>
        <p>
          Browse electronics, clothing, home essentials, and books. Search and filter products,
          manage your shopping cart, and place orders online.
        </p>
        <div className="hero-actions">
          <Link to="/products" className="btn btn-primary">
            Shop Now
          </Link>
          <Link to="/about" className="btn">
            About Us
          </Link>
        </div>
      </section>

      <div className="section-head">
        <div>
          <h2>Featured Products</h2>
          <p>Popular items from our store categories.</p>
        </div>
        <Link to="/products">View all products</Link>
      </div>

      <div className="product-grid">
        {featuredProducts.map((p) => (
          <div className="product-card" key={p.id}>
            <div className={`product-media ${getCategoryMediaClass(p.category)}`}>
              <CategoryIcon categoryName={p.category} size={36} />
            </div>
            <div className="product-body">
              <div className="product-meta">
                <span className="tag">{p.category}</span>
                <span className="tabular">{p.stock} in stock</span>
              </div>
              <div className="product-title">{p.name}</div>
              <p className="product-desc">{p.description}</p>
              <div className="product-footer">
                <span className="product-price">${p.price.toFixed(2)}</span>
                <Link to="/products" className="btn sm">
                  View
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="section-head">
        <div>
          <h2>Product List (Static Table)</h2>
          <p>Initial hard-coded product table shown on the home page.</p>
        </div>
      </div>
      <StaticProductTable />
    </div>
  );
}

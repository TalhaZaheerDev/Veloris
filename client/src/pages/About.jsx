import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div>
      <div className="page-header">
        <div>
          <h1>About Veloris</h1>
          <p>Quality everyday products, simple shopping, and reliable service.</p>
        </div>
      </div>

      <div className="card">
        <h3 style={{ marginBottom: 8 }}>Who We Are</h3>
        <p style={{ margin: '0 0 12px', color: '#374151' }}>
          Veloris is an online retail store offering a practical selection of electronics, clothing,
          home and kitchen essentials, and books. Our goal is to make everyday shopping simple by
          bringing dependable products together in one easy-to-browse store.
        </p>
        <p style={{ margin: 0, color: '#374151' }}>
          Every item we list is carefully priced and kept ready to order, so you can spend less
          time searching and more time enjoying what you buy.
        </p>
      </div>

      <div className="stack-grid">
        <div className="stack-card">
          <h3>Electronics</h3>
          <p>Headphones, smart watches, speakers, keyboards, and everyday charging accessories.</p>
        </div>
        <div className="stack-card">
          <h3>Clothing</h3>
          <p>Comfortable wardrobe staples including cotton tees, hoodies, jackets, and footwear.</p>
        </div>
        <div className="stack-card">
          <h3>Home &amp; Kitchen</h3>
          <p>Practical appliances and lighting designed for daily cooking, coffee, and comfort.</p>
        </div>
        <div className="stack-card">
          <h3>Books</h3>
          <p>Popular programming and computer science titles for students and professionals.</p>
        </div>
      </div>

      <div className="card" style={{ marginTop: 16 }}>
        <h3 style={{ marginBottom: 8 }}>Customer Support</h3>
        <p style={{ margin: '0 0 6px', color: '#374151' }}>
          Have a question about a product or your order? Reach out to our support team anytime.
        </p>
        <p className="muted" style={{ margin: 0 }}>
          Email: support@veloris.com · Hours: Monday – Saturday, 9:00 a.m. – 6:00 p.m.
        </p>
      </div>

      <div style={{ marginTop: 18 }}>
        <Link to="/products" className="btn btn-primary">
          Browse Products
        </Link>
      </div>
    </div>
  );
}

// STEP 1 of the product table requirement: a static table with hard-coded data.
// (The dynamic version using TanStack Table + backend API is ProductTable.jsx)
const staticProducts = [
  { id: 1, name: 'Wireless Headphones', category: 'Electronics', price: 79.99, stock: 25 },
  { id: 2, name: 'Cotton T-Shirt', category: 'Clothing', price: 14.99, stock: 100 },
  { id: 3, name: 'Coffee Maker', category: 'Home & Kitchen', price: 45.0, stock: 22 },
  { id: 4, name: 'Clean Code', category: 'Books', price: 35.0, stock: 30 },
];

export default function StaticProductTable() {
  return (
    <div className="table-shell">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Product</th>
            <th>Category</th>
            <th>Price</th>
            <th>Stock</th>
          </tr>
        </thead>
        <tbody>
          {staticProducts.map((p) => (
            <tr key={p.id}>
              <td className="tabular muted">{p.id}</td>
              <td className="cell-product-name">{p.name}</td>
              <td>
                <span className="tag">{p.category}</span>
              </td>
              <td className="tabular">${p.price.toFixed(2)}</td>
              <td className="tabular">{p.stock}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

import ProductTable from '../components/ProductTable';

export default function Products() {
  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Products</h1>
          <p>Search, filter by category, sort columns, or switch between table and card views.</p>
        </div>
      </div>
      <ProductTable />
    </div>
  );
}

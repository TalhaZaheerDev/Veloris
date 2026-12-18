import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { flexRender, getCoreRowModel, useReactTable } from '@tanstack/react-table';
import { fetchProducts, fetchCategories } from '../store/productsSlice';
import { addToCart } from '../store/cartSlice';
import { increment, decrement, reset } from '../store/counterSlice';
import { CategoryIcon, getCategoryMediaClass } from './CategoryVisual';

const PAGE_SIZE = 5;

// Small cell component: quantity selector powered by the counterSlice
function QuantityCell({ id }) {
  const dispatch = useDispatch();
  const qty = useSelector((s) => s.counter.quantities[id] || 1);
  return (
    <span className="qty">
      <button type="button" onClick={() => dispatch(decrement(id))}>
        -
      </button>
      <strong>{qty}</strong>
      <button type="button" onClick={() => dispatch(increment(id))}>
        +
      </button>
    </span>
  );
}

function AddCell({ product, fullWidth = false }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const token = useSelector((s) => s.auth.token);
  const qty = useSelector((s) => s.counter.quantities[product.id] || 1);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    if (!token) return navigate('/login', { state: { from: { pathname: '/products' } } });
    dispatch(addToCart({ product, quantity: qty }));
    dispatch(reset(product.id));
    setAdded(true);
    setTimeout(() => setAdded(false), 1000);
  };

  return (
    <button type="button" className={fullWidth ? 'primary' : 'dark sm'} onClick={handleAdd}>
      {added ? 'Added' : 'Add to Cart'}
    </button>
  );
}

export default function ProductTable() {
  const dispatch = useDispatch();
  const { items, pageCount, total, categories, status, error } = useSelector((s) => s.products);

  // Table state (server-side: the backend does the paging / sorting / filtering)
  const [pageIndex, setPageIndex] = useState(0);
  const [sorting, setSorting] = useState([]);
  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [viewMode, setViewMode] = useState('table'); // 'table' | 'cards'

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  // Debounce the search box so we don't hit the API on every keystroke
  useEffect(() => {
    const t = setTimeout(() => {
      setSearch(searchInput);
      setPageIndex(0);
    }, 350);
    return () => clearTimeout(t);
  }, [searchInput]);

  // Re-fetch whenever page / sorting / search / category changes
  useEffect(() => {
    dispatch(
      fetchProducts({
        page: pageIndex + 1,
        limit: PAGE_SIZE,
        search: search || undefined,
        category: category || undefined,
        sortBy: sorting[0]?.id,
        order: sorting[0]?.desc ? 'desc' : 'asc',
      })
    );
  }, [dispatch, pageIndex, sorting, search, category]);

  const columns = useMemo(
    () => [
      {
        accessorKey: 'id',
        header: 'ID',
        cell: (info) => <span className="tabular muted">{info.getValue()}</span>,
      },
      {
        accessorKey: 'name',
        header: 'Name',
        cell: ({ row }) => (
          <div>
            <div className="cell-product-name">{row.original.name}</div>
            {row.original.description && (
              <div className="cell-product-sub">{row.original.description}</div>
            )}
          </div>
        ),
      },
      {
        id: 'category',
        header: 'Category',
        accessorFn: (r) => r.Category?.name,
        enableSorting: false,
        cell: (info) => <span className="tag">{info.getValue() || 'General'}</span>,
      },
      {
        accessorKey: 'price',
        header: 'Price',
        cell: (info) => <span className="tabular">${Number(info.getValue()).toFixed(2)}</span>,
      },
      {
        accessorKey: 'stock',
        header: 'Stock',
        cell: (info) => <span className="tabular">{info.getValue()}</span>,
      },
      {
        id: 'quantity',
        header: 'Qty',
        enableSorting: false,
        cell: ({ row }) => <QuantityCell id={row.original.id} />,
      },
      {
        id: 'actions',
        header: '',
        enableSorting: false,
        cell: ({ row }) => <AddCell product={row.original} />,
      },
    ],
    []
  );

  const table = useReactTable({
    data: items,
    columns,
    pageCount,
    state: { sorting, pagination: { pageIndex, pageSize: PAGE_SIZE } },
    manualPagination: true,
    manualSorting: true,
    onSortingChange: (updater) => {
      setSorting(updater);
      setPageIndex(0);
    },
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div>
      <div className="toolbar">
        <input
          placeholder="Search products..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            setPageIndex(0);
          }}
        >
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        <div className="view-toggle" role="group" aria-label="View mode">
          <button
            type="button"
            className={viewMode === 'table' ? 'active' : ''}
            onClick={() => setViewMode('table')}
          >
            Table
          </button>
          <button
            type="button"
            className={viewMode === 'cards' ? 'active' : ''}
            onClick={() => setViewMode('cards')}
          >
            Cards
          </button>
        </div>

        <span className="count-text">{total} products</span>
      </div>

      {error && (
        <div className="error-banner" style={{ marginBottom: 14 }}>
          {error}
        </div>
      )}

      {viewMode === 'table' ? (
        <div className="table-shell">
          <table className={status === 'loading' ? 'loading' : ''}>
            <thead>
              {table.getHeaderGroups().map((hg) => (
                <tr key={hg.id}>
                  {hg.headers.map((h) => (
                    <th
                      key={h.id}
                      onClick={h.column.getToggleSortingHandler()}
                      className={h.column.getCanSort() ? 'sortable' : ''}
                    >
                      {flexRender(h.column.columnDef.header, h.getContext())}
                      {{ asc: ' ▲', desc: ' ▼' }[h.column.getIsSorted()] ?? ''}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody>
              {table.getRowModel().rows.map((row) => (
                <tr key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
                  ))}
                </tr>
              ))}
              {status === 'succeeded' && items.length === 0 && (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', padding: 28, color: '#6b7280' }}>
                    No products found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="product-grid" style={status === 'loading' ? { opacity: 0.6 } : undefined}>
          {items.map((p) => {
            const catName = p.Category?.name || 'General';
            return (
              <div className="product-card" key={p.id}>
                <div className={`product-media ${getCategoryMediaClass(catName)}`}>
                  <CategoryIcon categoryName={catName} size={36} />
                </div>
                <div className="product-body">
                  <div className="product-meta">
                    <span className="tag">{catName}</span>
                    <span className="tabular">{p.stock} in stock</span>
                  </div>
                  <div className="product-title">{p.name}</div>
                  <p className="product-desc">{p.description || 'In stock and ready to ship.'}</p>
                  <div className="product-footer">
                    <span className="product-price">${Number(p.price).toFixed(2)}</span>
                    <span className="muted tabular">#{p.id}</span>
                  </div>
                  <div className="product-card-controls">
                    <QuantityCell id={p.id} />
                    <AddCell product={p} fullWidth />
                  </div>
                </div>
              </div>
            );
          })}
          {status === 'succeeded' && items.length === 0 && (
            <div className="empty-state" style={{ gridColumn: '1 / -1' }}>
              <h3>No products found</h3>
              <p>Try a different search term or category.</p>
            </div>
          )}
        </div>
      )}

      <div className="pagination">
        <button type="button" onClick={() => setPageIndex(0)} disabled={pageIndex === 0}>
          {'<<'}
        </button>
        <button type="button" onClick={() => setPageIndex((p) => p - 1)} disabled={pageIndex === 0}>
          Prev
        </button>
        <span>
          Page {pageIndex + 1} of {pageCount || 1}
        </span>
        <button
          type="button"
          onClick={() => setPageIndex((p) => p + 1)}
          disabled={pageIndex + 1 >= pageCount}
        >
          Next
        </button>
        <button
          type="button"
          onClick={() => setPageIndex(Math.max(pageCount - 1, 0))}
          disabled={pageIndex + 1 >= pageCount}
        >
          {'>>'}
        </button>
      </div>
    </div>
  );
}

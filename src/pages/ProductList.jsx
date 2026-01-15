
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

export default function ProductList() {
  const products = useSelector(state => state.products.products);

  return (
    <div className="list-container">
      <div className="list-header">
        <h2>Product Inventory</h2>
        <Link to="/add" className="add-btn-link">
          ➕ Add Product
        </Link>
      </div>

      <table className="product-table">
        <thead>
          <tr>
            <th>Product Name</th>
            <th>Category</th>
            <th>Total Cost (₹)</th>
            <th>Raw Materials</th>
          </tr>
        </thead>

        <tbody>
          {products.length === 0 ? (
            <tr>
              <td colSpan="4" className="empty-row">
                No products added yet
              </td>
            </tr>
          ) : (
            products.map(p => (
              <tr key={p.id}>
                <td>
                  <Link to={`/edit/${p.id}`} className="product-link">
                    {p.name}
                  </Link>
                </td>
                <td>{p.category}</td>
                <td>₹ {p.totalCost}</td>
                <td>{p.materials.length}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

import { useState } from "react";
import { useDispatch } from "react-redux";
import { addProduct } from "../features/products/productSlice";
import { v4 as uuid } from "uuid";
import MaterialForm from "../components/MaterialForm";
import { useNavigate } from "react-router-dom";

export default function ProductForm() {
  const navigate = useNavigate();

  const dispatch = useDispatch();
  const [product, setProduct] = useState({
    name: "",
    unit: "",
    category: "",
    expiryDate: "",
    materials: [],
    totalCost: 0,
  });

  const addMaterial = (material) => {
    const materials = [...product.materials, material];
    const totalCost = materials.reduce(
      (sum, m) => sum + m.totalAmount, 0
    );
    setProduct({ ...product, materials, totalCost });
  };

  const saveProduct = () => {
    dispatch(addProduct({ ...product, id: uuid() }));
    alert("Product saved successfully");
    navigate("/");
  };


  return (

    <div className="form-container">
      <h2 className="form-title">Add Product</h2>

      {/* Product Name */}
      <div className="form-group">
        <small className="form-hint">Product Name:- </small>
        <input
          type="text"
          placeholder="Enter product name"
          onChange={e => setProduct({ ...product, name: e.target.value })}
        />

      </div>

      {/* Unit */}
      <div className="form-group">
        <small className="form-hint">Unit of Product:- </small>
        <select
          value={product.unit}
          onChange={e => setProduct({ ...product, unit: e.target.value })}
        >
          <option value="">Select Unit</option>
          <option value="ml">ml</option>
          <option value="ltr">ltr</option>
          <option value="gm">gm</option>
          <option value="kg">kg</option>
          <option value="mtr">mtr</option>
          <option value="mm">mm</option>
          <option value="box">box</option>
          <option value="units">units</option>
        </select>

      </div>

      {/* Category */}
      <div className="form-group">
        <small className="form-hint">Product Category:- </small>
        <select
          value={product.category}
          onChange={e => setProduct({ ...product, category: e.target.value })}
        >
          <option value="">Select Category</option>
          <option value="Finished">Finished</option>
          <option value="Semi Finished">Semi Finished</option>
          <option value="Subsidiary">Subsidiary</option>
        </select>

      </div>

      {/* Expiry Date */}
      <div className="form-group">
        <small className="form-hint">Expiry Date (Future Date):- </small>
        <input
          type="date"
          onChange={e => setProduct({ ...product, expiryDate: e.target.value })}
        />

      </div>

      <MaterialForm onAdd={addMaterial} />

      <h3 className="total-cost">Total Cost: ₹ {product.totalCost}</h3>

      <button className="save-btn" onClick={saveProduct}>
        Save Product
      </button>
    </div>

  );
}

import { useState } from "react";
import { v4 as uuid } from "uuid";

export default function MaterialForm({ onAdd }) {
  const [material, setMaterial] = useState({
    name: "",
    unit: "",
    quantity: "",
    price: "",
  });

  const totalPrice = material.quantity * material.price;
  const tax = totalPrice * 0.10;
  const totalAmount = totalPrice + tax;

  const addMaterial = () => {
    if (!material.name || !material.unit || !material.quantity || !material.price) {
      alert("Please fill all material fields");
      return;
    }

    onAdd({
      materialId: uuid(),
      ...material,
      totalPrice,
      tax,
      totalAmount,
    });

    // Clear form after add
    setMaterial({
      name: "",
      unit: "",
      quantity: "",
      price: "",
    });
  };

  return (
    <div className="material-card">
      <h4 className="section-title">Add Raw Material</h4>

      {/* Material Name */}
      <div className="form-group">
         <small className="form-hint">Material Name:- </small>
        <input
          type="text"
          placeholder="Enter material name"
          value={material.name}
          onChange={e => setMaterial({ ...material, name: e.target.value })}
        />
       
      </div>

      {/* Unit */}
      <div className="form-group">
         <small className="form-hint">Unit of Material:- </small>
        <select
          value={material.unit}
          onChange={e => setMaterial({ ...material, unit: e.target.value })}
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

      {/* Quantity */}
      <div className="form-group">
        <small className="form-hint">Quantity of Material:- </small>
        <input
          type="number"
          placeholder="Enter quantity"
          value={material.quantity}
          onChange={e => setMaterial({ ...material, quantity: e.target.value })}
        />
        
      </div>

      {/* Price */}
      <div className="form-group">
         <small className="form-hint">Price per Unit (₹):- </small>
        <input
          type="number"
          placeholder="Enter unit price"
          value={material.price}
          onChange={e => setMaterial({ ...material, price: e.target.value })}
        />
       
      </div>

      {/* Calculations */}
      <div className="calculation-box">
        <p>Total Price: ₹ {totalPrice || 0}</p>
        <p>Tax (10%): ₹ {tax || 0}</p>
        <p><strong>Total Amount: ₹ {totalAmount || 0}</strong></p>
      </div>

      <button className="add-btn" onClick={addMaterial}>
        Add Material
      </button>
    </div>
  );
}

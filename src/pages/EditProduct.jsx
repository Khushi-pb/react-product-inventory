
import { useParams, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { updateProduct } from "../features/products/productSlice";
import MaterialForm from "../components/MaterialForm";
import { useState } from "react";

export default function EditProduct() {
    const { id } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const existingProduct = useSelector(
        state => state.products.products.find(p => p.id === id)
    );

    const [product, setProduct] = useState(existingProduct);

    const addMaterial = (material) => {
        const materials = [...product.materials, material];
        const totalCost = materials.reduce(
            (sum, m) => sum + m.totalAmount,
            0
        );
        setProduct({ ...product, materials, totalCost });
    };

    const update = () => {
        dispatch(updateProduct(product));
        alert("Product Updated Successfully");
        navigate("/");
    };

    return (
        <div className="form-container">
            <button
                className="back-btn"
                onClick={() => navigate("/")}
            >
                ← Back to Product List
            </button>
            <h2 className="form-title">Edit Product</h2>

            {/* Product Name */}
            <div className="form-group">
                <small className="form-hint">Product Name:- </small>
                <input
                    type="text"
                    value={product.name}
                    onChange={e =>
                        setProduct({ ...product, name: e.target.value })
                    }
                />

            </div>

            {/* Raw Material Section */}
            <MaterialForm onAdd={addMaterial} />

            <h3 className="total-cost">
                Total Cost: ₹ {product.totalCost}
            </h3>

            <button className="save-btn" onClick={update}>
                Update Product
            </button>
        </div>
    );
}

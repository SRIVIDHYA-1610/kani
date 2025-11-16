import { useState, useEffect } from "react";
import axios from "axios";

function AdminPage() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");

  const token = localStorage.getItem("token");

  const load = async () => {
    const res = await axios.get("http://localhost:5000/products");
    setProducts(res.data);
  };

  const addProduct = async () => {
    await axios.post(
      "http://localhost:5000/addproduct",
      { name },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    load();
  };

  const deleteProduct = async (id) => {
    await axios.delete(`http://localhost:5000/deleteproduct/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    load();
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div>
      <h2>Admin Panel</h2>

      <input placeholder="Product Name" onChange={(e) => setName(e.target.value)} />
      <button onClick={addProduct}>Add Product</button>

      {products.map((p) => (
        <p key={p._id}>
          {p.name}
          <button onClick={() => deleteProduct(p._id)}>Delete</button>
        </p>
      ))}
    </div>
  );
}

export default AdminPage;

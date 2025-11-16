import { useEffect, useState } from "react";
import axios from "axios";

function UserPage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/products").then((res) => setProducts(res.data));
  }, []);

  return (
    <div>
      <h2>Products List (User View)</h2>
      {products.map((p) => (
        <p key={p._id}>{p.name}</p>
      ))}
    </div>
  );
}

export default UserPage;

import { useState } from "react";
import axios from "axios";

function App() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("user");
  const [isLogin, setIsLogin] = useState(true);

  const handleSubmit = async () => {
    if (!isLogin && password !== confirmPassword) return alert("Passwords don't match");

    const url = isLogin ? "http://localhost:5000/login" : "http://localhost:5000/signup";
    const data = isLogin ? { username, password } : { username, email, password, role };

    const res = await axios.post(url, data);

    if (isLogin) {
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);
      res.data.role === "admin" ? window.location.href = "/admin" : window.location.href = "/user";
    } else {
      alert("Signup Completed!");
      setIsLogin(true);
    }
  };

  return (
    <div>
      <h2>{isLogin ? "Login" : "Signup"}</h2>

      <input placeholder="Username" onChange={(e) => setUsername(e.target.value)} />

      {!isLogin && <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />}

      <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />

      {!isLogin && <input type="password" placeholder="Confirm Password" onChange={(e) => setConfirmPassword(e.target.value)} />}

      {!isLogin && (
        <select onChange={(e) => setRole(e.target.value)}>
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
      )}

      <button onClick={handleSubmit}>{isLogin ? "Login" : "Signup"}</button>

      <p onClick={() => setIsLogin(!isLogin)} style={{ cursor: "pointer" }}>
        {isLogin ? "Go to Signup" : "Go to Login"}
      </p>
    </div>
  );
}

export default App;

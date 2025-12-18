import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const loginAsManager = () => {
    login("manager");
    navigate("/dashboard");
  };

  const loginAsStoreKeeper = () => {
    login("storekeeper");
    navigate("/products");
  };

  return (
    <div className="container">
      <h2>Login</h2>
      <button onClick={loginAsManager}>Login as Manager</button>
      <button onClick={loginAsStoreKeeper}>Login as Store Keeper</button>
    </div>
  );
}

export default Login;

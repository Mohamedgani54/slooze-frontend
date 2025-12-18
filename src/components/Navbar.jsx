import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

function Navbar() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav style={styles.nav}>
      <div>
        {user?.role === "manager" && (
          <Link to="/dashboard" style={styles.link}>Dashboard</Link>
        )}
        <Link to="/products" style={styles.link}>Products</Link>
      </div>

      <div>
        <button onClick={toggleTheme} style={styles.button}>
          {theme === "light" ? "🌙 Dark" : "☀️ Light"}
        </button>
        <button onClick={handleLogout} style={styles.button}>
          Logout
        </button>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "10px 20px",
    background: "#ddd",
    marginBottom: "20px",
  },
  link: {
    marginRight: "15px",
    textDecoration: "none",
    fontWeight: "bold",
  },
  button: {
    marginLeft: "10px",
    padding: "5px 10px",
    cursor: "pointer",
  },
};

export default Navbar;

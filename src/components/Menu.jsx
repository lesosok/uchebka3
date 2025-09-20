import { NavLink, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";
import { useAuth } from "./AuthContext";

export default function Menu() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { user } = useAuth();
  const navigate = useNavigate();

  console.log("user в Menu:", user);

  const navLinkStyle = ({ isActive }) => ({
    color: isActive ? "red" : theme === "dark" ? "#fff" : "#000",
    fontWeight: isActive ? "bold" : "normal",
    marginRight: "10px",
    textDecoration: "none",
  });

  const loginTabName = user ? `${user.fullName} (${user.role})` : "Войти";

  const handleLoginClick = () => {
    navigate("/login");
  };

  return (
    <nav
      style={{
        marginBottom: "20px",
        padding: "10px",
        backgroundColor: theme === "dark" ? "#333" : "#f0f0f0",
      }}
    >
      <NavLink to="/" end style={navLinkStyle}>
        Каталог товаров
      </NavLink>

      <NavLink to="/korzina" end style={navLinkStyle}>
        Корзина
      </NavLink>

      <span
        onClick={handleLoginClick}
        style={{
          cursor: "pointer",
          color: theme === "dark" ? "#fff" : "#000",
          fontWeight: "bold",
          marginRight: "10px",
        }}
      >
        {loginTabName}
      </span>

      <button onClick={toggleTheme} style={{ marginLeft: "20px" }}>
        Переключить тему ({theme})
      </button>
    </nav>
  );
}

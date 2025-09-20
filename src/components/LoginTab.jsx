import { useState } from "react";
import { useAuth } from "./AuthContext";

export function LoginTab() {
  const { user, error, login, logout } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  if (user) {
    return (
      <div>
        <h1>{user.fullName} ({user.role})</h1>
        <h2>Email: {user.email}</h2>
        <button onClick={logout}>Выйти</button>
      </div>
    );
  }

  return (
    <div>
      <h1>Войти</h1>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Пароль"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />
      <button onClick={() => login(email, password)}>Войти</button>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}
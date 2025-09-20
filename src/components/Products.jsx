import { useContext, useState, useEffect } from "react";
import { KorzinaContext } from "./Korzina";
import { ThemeContext } from "./ThemeContext";

export function Products() {
  const { items, addOne, removeOne } = useContext(KorzinaContext);
  const { theme } = useContext(ThemeContext);

  const [products, setProducts] = useState([]);

  const textColor = theme === "dark" ? "#fff" : "#000";
  const bgColor = theme === "dark" ? "#333" : "#fff";

  useEffect(() => {
    fetch("http://localhost:3001/api/services")
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error("Ошибка загрузки данных из MSSQL:", err));
  }, []);

  return (
    <div style={{ backgroundColor: bgColor, color: textColor }}>
      <h1>Каталог товаров</h1>
      {products.map((p) => {
        const qty = items[p.id]?.quantity || 0;

        return (
          <div key={p.id}>
            <img src={p.ImageURL} alt={"фото услуги"} />
            <h2>{p.ServiceName}</h2>
            <h3>{p.Description}</h3>
            <h3>Длительность: {p.Duration} минут</h3>
            <h3>Цена: {p.ServicePrice} рублей</h3>
            <button onClick={() => removeOne(p.id)}>-</button>
            {qty}
            <button onClick={() => addOne(p)}>+</button>
          </div>
        );
      })}
    </div>
  );
}
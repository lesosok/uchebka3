import { createContext, useState, useContext } from "react";

export const KorzinaContext = createContext();

export const KorzinaProvider = ({ children }) => {
  const [items, setItems] = useState({});

  const addOne = (product) => {
    setItems((prev) => {
      const id = product.id;
      const qty = prev[id] ? prev[id].quantity + 1 : 1;
      return { ...prev, [id]: { product, quantity: qty } };
    });
  };

  const removeOne = (productId) => {
    setItems((prev) => {
      if (!prev[productId]) return prev;
      const qty = prev[productId].quantity - 1;
      if (qty <= 0) {
        const copy = { ...prev };
        delete copy[productId];
        return copy;
      }
      return { ...prev, [productId]: { product: prev[productId].product, quantity: qty } };
    });
  };

  return (
    <KorzinaContext.Provider value={{ items, addOne, removeOne }}>
      {children}
    </KorzinaContext.Provider>
  );
};

export function Korzina() {
  const { items, addOne, removeOne } = useContext(KorzinaContext);
  const entries = Object.values(items);

  const totalQty = entries.reduce((sum, entry) => sum + entry.quantity, 0);
  const totalPrice = entries.reduce((sum, entry) => sum + entry.quantity * parseFloat(entry.product.ServicePrice), 0);

  return (
    <div>
      <h1>Корзина</h1>
      {entries.length === 0 ? (
        <h3>Корзина пустая</h3>
      ) : (
        <div>
          {entries.map(({ product, quantity }) => (
            <div key={product.id}>
              <img src={product.ImageURL} alt={product.ServiceName} />
              <h2>{product.ServiceName}</h2>
              <h3>{product.Description}</h3>
              <h3>Длительность: {product.Duration} минут</h3>
              <h3>Цена: {product.ServicePrice} рублей</h3>
              <button onClick={() => removeOne(product.id)}>-</button>
              {quantity}
              <button onClick={() => addOne(product)}>+</button>
            </div>
          ))}

          <h2>Всего товаров: {totalQty}</h2>
          <h2>Общая цена: {totalPrice} рублей</h2>
        </div>
      )}
    </div>
  );
}
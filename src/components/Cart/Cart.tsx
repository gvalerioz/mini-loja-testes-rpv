import { Product } from '../../types';

interface CartItem {
  product: Product;
  quantity: number;
}

interface CartProps {
  items: CartItem[];
  onRemove: (id: number) => void;
}

export function Cart({ items, onRemove }: CartProps) {
  if (items.length === 0) {
    return <p>Seu carrinho está vazio</p>;
  }

  const total = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <div>
      {items.map((item) => (
        <div key={item.product.id}>
          <p>{item.product.name}</p>
          <p>Quantidade: {item.quantity}</p>
          <button onClick={() => onRemove(item.product.id)}>Remover</button>
        </div>
      ))}

      <p>Total: R$ {total.toFixed(2)}</p>
    </div>
  );
}
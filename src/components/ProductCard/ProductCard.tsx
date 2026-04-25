import { Product } from '../../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <article>
      <h2>{product.name}</h2>

      <p>R$ {product.price.toFixed(2)}</p>

      {!product.inStock && <span>Esgotado</span>}

      <button
        onClick={() => onAddToCart(product)}
        disabled={!product.inStock}
      >
        Adicionar ao carrinho
      </button>
    </article>
  );
}
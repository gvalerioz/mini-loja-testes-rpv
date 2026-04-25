import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ProductCard } from './ProductCard';
import { mockProduct, mockOutOfStockProduct } from '../../data/products';

describe('ProductCard', () => {
  it('deve exibir o nome do produto', () => {
    render(<ProductCard product={mockProduct} onAddToCart={() => {}} />);

    expect(
      screen.getByRole('heading', { name: /camiseta básica/i })
    ).toBeInTheDocument();
  });

  it('deve exibir o preço do produto', () => {
    render(<ProductCard product={mockProduct} onAddToCart={() => {}} />);

    expect(screen.getByText(/49\.90/)).toBeInTheDocument();
  });

  it('deve exibir "Esgotado" quando o produto está fora de estoque', () => {
    render(<ProductCard product={mockOutOfStockProduct} onAddToCart={() => {}} />);

    expect(screen.getByText(/esgotado/i)).toBeInTheDocument();
  });

  it('não deve exibir "Esgotado" quando o produto está em estoque', () => {
    render(<ProductCard product={mockProduct} onAddToCart={() => {}} />);

    expect(screen.queryByText(/esgotado/i)).not.toBeInTheDocument();
  });

  it('deve desabilitar o botão quando o produto está fora de estoque', () => {
    render(<ProductCard product={mockOutOfStockProduct} onAddToCart={() => {}} />);

    expect(
      screen.getByRole('button', { name: /adicionar ao carrinho/i })
    ).toBeDisabled();
  });

  it('deve chamar onAddToCart com o produto ao clicar no botão', async () => {
    const user = userEvent.setup();
    const handleAddToCart = jest.fn();

    render(<ProductCard product={mockProduct} onAddToCart={handleAddToCart} />);

    await user.click(
      screen.getByRole('button', { name: /adicionar ao carrinho/i })
    );

    expect(handleAddToCart).toHaveBeenCalledTimes(1);
    expect(handleAddToCart).toHaveBeenCalledWith(mockProduct);
  });
});
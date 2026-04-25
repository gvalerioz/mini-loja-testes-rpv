import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Cart } from './Cart';
import { mockCartItems } from '../../data/products';

describe('Cart', () => {
  // Caso 1 — Com carrinho vazio, deve aparecer mensagem informativa
  it('deve exibir mensagem quando o carrinho está vazio', () => {
    render(<Cart items={[]} onRemove={() => {}} />);

    expect(screen.getByText(/seu carrinho está vazio/i)).toBeInTheDocument();
  });

  // Caso 2 — Os nomes dos produtos do mockCartItems devem aparecer na lista
  it('deve exibir os nomes dos produtos do carrinho', () => {
    render(<Cart items={mockCartItems} onRemove={() => {}} />);

    // mockCartItems tem Camiseta Básica e Tênis Esportivo
    expect(screen.getByText(/camiseta básica/i)).toBeInTheDocument();
    expect(screen.getByText(/tênis esportivo/i)).toBeInTheDocument();
  });

  // Caso 3 — Total: 49,90×2 + 199,90×1 = R$ 299,70
  it('deve exibir o total calculado corretamente', () => {
    render(<Cart items={mockCartItems} onRemove={() => {}} />);

    expect(screen.getByText(/299,70/)).toBeInTheDocument();
  });

  // Caso 4 — Clica em Remover e verifica se onRemove foi chamado com o id certo
  it('deve chamar onRemove com o id correto ao clicar em Remover', async () => {
    const user = userEvent.setup();
    const handleRemove = jest.fn();
    render(<Cart items={mockCartItems} onRemove={handleRemove} />);

    const removeButtons = screen.getAllByRole('button', { name: /remover/i });
    await user.click(removeButtons[0]);

    expect(handleRemove).toHaveBeenCalledTimes(1);
    expect(handleRemove).toHaveBeenCalledWith(mockCartItems[0].product.id);
  });

  // Caso 5 — Quando há itens, a mensagem de vazio NÃO deve aparecer
  it('não deve exibir mensagem de vazio quando há itens no carrinho', () => {
    render(<Cart items={mockCartItems} onRemove={() => {}} />);

    expect(screen.queryByText(/seu carrinho está vazio/i)).not.toBeInTheDocument();
  });
});

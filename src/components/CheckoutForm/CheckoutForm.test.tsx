import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CheckoutForm } from './CheckoutForm';

describe('CheckoutForm', () => {
  // Caso 1 — Os três campos do formulário devem estar na tela
  it('deve renderizar os campos de nome, e-mail e CEP', () => {
    render(<CheckoutForm onSubmit={() => {}} />);

    expect(screen.getByLabelText(/nome/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/e-mail/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/cep/i)).toBeInTheDocument();
  });

  // Caso 2 — Submeter com nome vazio deve mostrar mensagem de erro
  it('deve exibir erro quando o campo nome estiver vazio', async () => {
    const user = userEvent.setup();
    render(<CheckoutForm onSubmit={() => {}} />);

    await user.click(screen.getByRole('button', { name: /finalizar/i }));

    expect(screen.getByText(/nome é obrigatório/i)).toBeInTheDocument();
  });

  // Caso 3 — E-mail sem @ deve mostrar erro
  it('deve exibir erro para e-mail inválido', async () => {
    const user = userEvent.setup();
    render(<CheckoutForm onSubmit={() => {}} />);

    await user.type(screen.getByLabelText(/e-mail/i), 'emailsemarroba.com');
    await user.click(screen.getByRole('button', { name: /finalizar/i }));

    expect(screen.getByText(/e-mail inválido/i)).toBeInTheDocument();
  });

  // Caso 4 — CEP com menos de 8 dígitos deve mostrar erro
  it('deve exibir erro para CEP inválido', async () => {
    const user = userEvent.setup();
    render(<CheckoutForm onSubmit={() => {}} />);

    await user.type(screen.getByLabelText(/cep/i), '1234');
    await user.click(screen.getByRole('button', { name: /finalizar/i }));

    expect(screen.getByText(/cep inválido/i)).toBeInTheDocument();
  });

  // Caso 5 — Formulário válido deve chamar onSubmit com os dados digitados
  it('deve chamar onSubmit com os dados corretos quando o formulário é válido', async () => {
    const user = userEvent.setup();
    const handleSubmit = jest.fn();
    render(<CheckoutForm onSubmit={handleSubmit} />);

    await user.type(screen.getByLabelText(/nome/i), 'Maria Silva');
    await user.type(screen.getByLabelText(/e-mail/i), 'maria@email.com');
    await user.type(screen.getByLabelText(/cep/i), '28890000');
    await user.click(screen.getByRole('button', { name: /finalizar/i }));

    expect(handleSubmit).toHaveBeenCalledTimes(1);
    expect(handleSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        nome: 'Maria Silva',
        email: 'maria@email.com',
        cep: '28890000',
      })
    );
  });

  // Caso 6 — Com campos inválidos, onSubmit não deve ser chamado
  it('não deve chamar onSubmit quando há erros de validação', async () => {
    const user = userEvent.setup();
    const handleSubmit = jest.fn();
    render(<CheckoutForm onSubmit={handleSubmit} />);

    await user.click(screen.getByRole('button', { name: /finalizar/i }));

    expect(handleSubmit).not.toHaveBeenCalled();
  });
});

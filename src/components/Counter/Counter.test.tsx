import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Counter } from './Counter';

describe('Counter', () => {
  // Verifica se o contador começa em zero quando nenhum valor inicial é passado
  it('deve exibir a contagem inicial zero por padrão', () => {
    render(<Counter />);
    expect(screen.getByText('Contagem: 0')).toBeInTheDocument();
  });

  // Verifica se o contador respeita o valor inicial passado por prop
  it('deve exibir o valor inicial recebido por prop', () => {
    render(<Counter initialValue={5} />);
    expect(screen.getByText('Contagem: 5')).toBeInTheDocument();
  });

  // Simula um clique no botão Incrementar e verifica se o valor subiu
  it('deve incrementar a contagem ao clicar em Incrementar', async () => {
    const user = userEvent.setup();
    render(<Counter />);

    await user.click(screen.getByRole('button', { name: /incrementar/i }));

    expect(screen.getByText('Contagem: 1')).toBeInTheDocument();
  });

  // Simula um clique no botão Decrementar e verifica se o valor caiu
  it('deve decrementar a contagem ao clicar em Decrementar', async () => {
    const user = userEvent.setup();
    render(<Counter initialValue={3} />);

    await user.click(screen.getByRole('button', { name: /decrementar/i }));

    expect(screen.getByText('Contagem: 2')).toBeInTheDocument();
  });

  // Verifica se o botão Resetar volta o contador para zero
  it('deve resetar a contagem ao clicar em Resetar', async () => {
    const user = userEvent.setup();
    render(<Counter initialValue={10} />);

    await user.click(screen.getByRole('button', { name: /resetar/i }));

    expect(screen.getByText('Contagem: 0')).toBeInTheDocument();
  });

  // Clica três vezes seguidas e verifica se a contagem acumulou corretamente
  it('deve incrementar múltiplas vezes corretamente', async () => {
    const user = userEvent.setup();
    render(<Counter />);

    const btnIncrement = screen.getByRole('button', { name: /incrementar/i });
    await user.click(btnIncrement);
    await user.click(btnIncrement);
    await user.click(btnIncrement);

    expect(screen.getByText('Contagem: 3')).toBeInTheDocument();
  });

  // Verifica se o contador aceita valores negativos
  it('deve permitir contagem negativa', async () => {
    const user = userEvent.setup();
    render(<Counter />);

    await user.click(screen.getByRole('button', { name: /decrementar/i }));

    expect(screen.getByText('Contagem: -1')).toBeInTheDocument();
  });

  // Verifica se os três botões de controle estão na tela
  it('deve renderizar os três botões de controle', () => {
    render(<Counter />);

    expect(screen.getByRole('button', { name: /incrementar/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /decrementar/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /resetar/i })).toBeInTheDocument();
  });
});
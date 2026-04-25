import { useState } from 'react';

interface CounterProps {
  initialValue?: number;
}

export function Counter({ initialValue = 0 }: CounterProps) {
  const [count, setCount] = useState(initialValue);

  return (
    <div>
      <p>Contagem: {count}</p>
      <button onClick={() => setCount((c) => c + 1)}>Incrementar</button>
      <button onClick={() => setCount((c) => c - 1)}>Decrementar</button>
      <button onClick={() => setCount(0)}>Resetar</button>
    </div>
  );
}

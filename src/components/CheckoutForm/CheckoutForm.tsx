import { useState } from 'react';

interface CheckoutFormProps {
  onSubmit: (data: { name: string; email: string; cep: string }) => void;
}

export function CheckoutForm({ onSubmit }: CheckoutFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [cep, setCep] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate() {
    const newErrors: Record<string, string> = {};

    if (!name.trim()) {
      newErrors.name = 'Nome é obrigatório';
    }

    if (!email.includes('@')) {
      newErrors.email = 'E-mail inválido';
    }

    if (!/^\d{8}$/.test(cep.replace('-', ''))) {
      newErrors.cep = 'CEP inválido';
    }

    return newErrors;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      onSubmit({ name, email, cep });
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="name">Nome</label>
        <input id="name" value={name} onChange={(e) => setName(e.target.value)} />
        {errors.name && <p>{errors.name}</p>}
      </div>

      <div>
        <label htmlFor="email">E-mail</label>
        <input id="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        {errors.email && <p>{errors.email}</p>}
      </div>

      <div>
        <label htmlFor="cep">CEP</label>
        <input id="cep" value={cep} onChange={(e) => setCep(e.target.value)} />
        {errors.cep && <p>{errors.cep}</p>}
      </div>

      <button type="submit">Finalizar</button>
    </form>
  );
}
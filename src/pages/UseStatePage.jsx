import { useState } from 'react';

const UseStatePage = () => {
  const [numero, setNumero] = useState(0);

  return (
    <div>
      <h1>Hook useState</h1>
      <p>Este lo uso para crear un contador simple que sube y baja.</p>
      <div className="demo-box">
        <p>Cuenta: {numero}</p>
        <button onClick={() => setNumero(numero + 1)}>Sumar</button>
        <button onClick={() => setNumero(numero - 1)}>Restar</button>
      </div>
    </div>
  );
};

export default UseStatePage;
import { useState, useMemo } from 'react';

const UseMemoPage = () => {
  const [num, setNum] = useState(5);

  const doble = useMemo(() => {
    return num * 2;
  }, [num]);

  return (
    <div>
      <h1>Hook useMemo</h1>
      <p>Este recuerda el resultado de una operación para no repetirla si no es necesario.</p>
      <div className="demo-box">
        <p>El doble de {num} es {doble}</p>
        <button onClick={() => setNum(num + 1)}>Aumentar</button>
      </div>
    </div>
  );
};

export default UseMemoPage;
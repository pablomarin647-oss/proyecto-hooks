import { useState, useEffect } from 'react';

const UseEffectPage = () => {
  const [mensaje, setMensaje] = useState("Esperando...");

  useEffect(() => {
    alert("¡Entraste a la página de useEffect!");
    setMensaje("La página ya cargó completamente");
  }, []);

  return (
    <div>
      <h1>Hook useEffect</h1>
      <p>Este sirve para que pase algo apenas se abra la página, como esta alerta.</p>
      <div className="demo-box">
        <p>Estado: {mensaje}</p>
      </div>
    </div>
  );
};

export default UseEffectPage;
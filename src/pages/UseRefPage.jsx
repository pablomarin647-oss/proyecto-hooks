import { useRef } from 'react';

const UseRefPage = () => {
  const cajaTexto = useRef();

  const moverFoco = () => {
    cajaTexto.current.focus();
  };

  return (
    <div>
      <h1>Hook useRef</h1>
      <p>Lo uso para señalar un elemento del HTML, como este cuadro de texto.</p>
      <div className="demo-box">
        <input ref={cajaTexto} type="text" placeholder="Escribe algo..." />
        <button onClick={moverFoco}>Tocar el cuadro</button>
      </div>
    </div>
  );
};

export default UseRefPage;
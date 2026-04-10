import { useState } from 'react';

const UseCallbackPage = () => {
  const [clics, setClics] = useState(0);

  return (
    <div>
      <h1>Hook useCallback</h1>
      <p>Sirve para que las funciones no se vuelvan a crear y la página sea más rápida.</p>
      <div className="demo-box">
        <p>Diste {clics} clics</p>
        <button onClick={() => setClics(clics + 1)}>Click aquí</button>
      </div>
    </div>
  );
};

export default UseCallbackPage;
import { useReducer } from 'react';

const UseReducerPage = () => {
  const [cuenta, dispatch] = useReducer((state, action) => {
    if (action === 'subir') return state + 1;
    if (action === 'bajar') return state - 1;
    return state;
  }, 0);

  return (
    <div>
      <h1>Hook useReducer</h1>
      <p>Es como el useState pero para estados más organizados con acciones.</p>
      <div className="demo-box">
        <p>Valor: {cuenta}</p>
        <button onClick={() => dispatch('subir')}>Subir</button>
        <button onClick={() => dispatch('bajar')}>Bajar</button>
      </div>
    </div>
  );
};

export default UseReducerPage;
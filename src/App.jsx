import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './layout/Layout';

// Imports de las páginas
import UseStatePage from './pages/UseStatePage';
import UseEffectPage from './pages/UseEffectPage';
import UseContextPage from './pages/UseContextPage';
import UseRefPage from './pages/UseRefPage';
import UseReducerPage from './pages/UseReducerPage';
import UseCallbackPage from './pages/UseCallbackPage';
import UseMemoPage from './pages/UseMemoPage';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<h2>Selecciona un Hook en el menú para comenzar 🚀</h2>} />
          <Route path="/usestate" element={<UseStatePage />} />
          <Route path="/useeffect" element={<UseEffectPage />} />
          <Route path="/usecontext" element={<UseContextPage />} />
          <Route path="/useref" element={<UseRefPage />} />
          <Route path="/usereducer" element={<UseReducerPage />} />
          <Route path="/usecallback" element={<UseCallbackPage />} />
          <Route path="/usememo" element={<UseMemoPage />} />
          {/* Ruta de seguridad por si escribes algo mal */}
          <Route path="*" element={<h2>Página no encontrada</h2>} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
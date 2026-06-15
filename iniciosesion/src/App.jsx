import { Suspense, lazy } from 'react';
import { ProveedorAutenticacion } from './context/ContextoAutenticacion';
import { useAutenticacion } from './hooks/useAutenticacion';
import { ContenedorInicioSesion } from './components/ContenedorInicioSesion';
import './App.css';

// pos esto funciona yo quite los estilos feos de antes y conecte todo
const PanelControlPerezoso = lazy(() => import('./pages/PanelControl'));

const VistaPrincipal = () => {
  const { usuario } = useAutenticacion();

  return usuario ? (
    <Suspense fallback={<div>Cargando...</div>}>
      <PanelControlPerezoso />
    </Suspense>
  ) : (
    <ContenedorInicioSesion />
  );
};

function App() {
  return (
    <ProveedorAutenticacion>
      <VistaPrincipal />
    </ProveedorAutenticacion>
  );
}

export default App;
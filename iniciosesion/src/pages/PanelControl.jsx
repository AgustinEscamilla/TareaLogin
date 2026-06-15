import { useAutenticacion } from '../hooks/useAutenticacion';
import { conAutenticacion } from '../components/conAutenticacion';
import { Interruptor } from '../components/Interruptor';
import '../App.css'; 
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import UserPanel from '../components/UserPanel';
import StatsPanel from '../components/StatsPanel';
import ActivityList from '../components/ActivityList';

// aqui puse profe la vista principal yo me asegure de que tuviera los estilos
const PanelControl = () => {
  const { usuario, cerrarSesion } = useAutenticacion();

  return (
    <Interruptor render={({ estaAbierto, alternar }) => (
      estaAbierto ? (
        <div style={{ background: 'rgba(0,0,0,0.5)', position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
          <div style={{ background: '#fff', padding: '40px', borderRadius: '8px', textAlign: 'center' }}>
            <h2>Bienvenido {usuario.correo}</h2>
            <button onClick={alternar} style={{ marginTop: '20px', padding: '10px 20px', cursor: 'pointer', background: '#007bff', color: 'white', border: 'none', borderRadius: '5px' }}>
              Cerrar Mensaje
            </button>
          </div>
        </div>
      ) : (
        <div className="app-container">
          <Sidebar />
          <main className="main-content">
            <Header />

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
              <UserPanel />
              <StatsPanel />
            </div>

            <ActivityList />

            <button onClick={cerrarSesion} style={{ marginTop: '20px', background: 'red', color: 'white', padding: '10px', cursor: 'pointer', border: 'none', borderRadius: '5px' }}>
              Cerrar sesión
            </button>

          </main>
        </div>
      )
    )} />
  );
};

const PanelProtegido = conAutenticacion(PanelControl);

export default function PanelControlFinal(props) {
  return <PanelProtegido {...props} />;
}
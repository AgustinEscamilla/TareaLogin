import { useState } from 'react';
import { ContextoAutenticacion } from './Contexto';

// maestro funciona asi yo guardo el estado de la sesion en este lugar
export const ProveedorAutenticacion = ({ children }) => {
  const [usuario, setUsuario] = useState(null);

  const iniciarSesion = (correo) => {
    setUsuario({ correo });
  };

  const cerrarSesion = () => {
    setUsuario(null);
  };

  return (
    <ContextoAutenticacion.Provider value={{ usuario, iniciarSesion, cerrarSesion }}>
      {children}
    </ContextoAutenticacion.Provider>
  );
};
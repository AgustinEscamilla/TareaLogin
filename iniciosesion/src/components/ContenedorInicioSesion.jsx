import { useState } from 'react';
import { useAutenticacion } from '../hooks/useAutenticacion';
import { iniciarSesionFalso } from '../services/servicioAutenticacion';
import { FormularioInicioSesion } from './FormularioInicioSesion';

// pos esto funciona para manejar los datos y yo controlo la accion del boton
export const ContenedorInicioSesion = () => {
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const { iniciarSesion } = useAutenticacion();

  const manejarEnvio = (e) => {
    e.preventDefault();
    if (iniciarSesionFalso(correo, password)) {
      iniciarSesion(correo);
    }
  };

  return (
    <FormularioInicioSesion 
      correo={correo} 
      setCorreo={setCorreo} 
      password={password} 
      setPassword={setPassword} 
      onSubmit={manejarEnvio} 
    />
  );
};
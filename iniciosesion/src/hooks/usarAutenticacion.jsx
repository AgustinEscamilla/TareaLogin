import { useContext } from 'react';
import { ContextoAutenticacion } from '../context/ContextoAutenticacion';

// aqui puse profe una herramienta que yo uso para obtener los datos de la sesion
export const usarAutenticacion = () => {
  const contexto = useContext(ContextoAutenticacion);
  return contexto;
};
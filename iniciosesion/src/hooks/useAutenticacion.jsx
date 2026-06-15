import { useContext } from 'react';
import { ContextoAutenticacion } from '../context/Contexto';

// aqui puse profe una herramienta que yo uso para obtener los datos de la sesion
export const useAutenticacion = () => {
  const contexto = useContext(ContextoAutenticacion);
  return contexto;
};
import { useAutenticacion } from '../hooks/useAutenticacion';

// maestro funciona asi yo valido el acceso antes de mostrar el contenido
export const conAutenticacion = (ComponenteEnvuelto) => {
  return (props) => {
    const { usuario } = useAutenticacion();

    if (!usuario) {
      return <p>Acceso denegado. Por favor, inicia sesión.</p>;
    }

    return <ComponenteEnvuelto {...props} />;
  };
};
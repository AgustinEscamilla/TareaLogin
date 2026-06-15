import { useState } from 'react';

// aqui maestro yo implemente esta funcion para cambiar la vista del mensaje
export const Interruptor = ({ render }) => {
  const [estaAbierto, setEstaAbierto] = useState(true); 

  const alternar = () => setEstaAbierto(!estaAbierto);

  return render({ estaAbierto, alternar });
};
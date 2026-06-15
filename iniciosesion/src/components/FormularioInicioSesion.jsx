// esto sirve para mostrar el diseno visual y yo coloque los campos de texto
export const FormularioInicioSesion = ({ correo, setCorreo, password, setPassword, onSubmit }) => {
  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', maxWidth: '300px', margin: 'auto' }}>
      <h2>Iniciar Sesión</h2>
      <form onSubmit={onSubmit}>
        <div>
          <label>Correo:</label>
          <input type="email" value={correo} onChange={(e) => setCorreo(e.target.value)} required />
        </div>
        <div>
          <label>Contraseña:</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        <button type="submit" style={{ marginTop: '10px' }}>Iniciar Sesión</button>
      </form>
    </div>
  );
};